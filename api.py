import os
from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pydantic import BaseModel
import time
from typing import List, Dict, Any, Optional
import bcrypt
import jwt
from datetime import datetime, timedelta
import joblib
import pandas as pd

from route_engine import RouteEngine
from llm_feedback import generate_route_explanation, apply_feedback_to_db, generate_recommendation_insight

# Constants
MONGO_URI        = "mongodb://localhost:27017/"
DB_NAME          = "walletwise4"
COL_ROUTES       = "routes"
COL_STNS         = "stations"
COL_USERS        = "users"
COL_HISTORY      = "user_history"
K_PATHS          = 5

JWT_SECRET = "super_secret_jwt_key_walletwise_v2"
ALGORITHM = "HS256"

P_BUDGET, P_FASTEST, P_BALANCED, P_COMFORT = 0, 1, 2, 3
PIDX = {"budget": P_BUDGET, "fastest": P_FASTEST, "balanced": P_BALANCED, "comfort": P_COMFORT}

import threading
from concurrent.futures import ThreadPoolExecutor, as_completed

app = FastAPI(title="WalletWise API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()

class GraphCache:
    graph = None
    station_names = None
    stn_list = None
    model_path = None

_db_client = None

def get_db():
    global _db_client
    if _db_client is None:
        from pymongo import MongoClient
        _db_client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=4000)
    return _db_client

# ── AUTHENTICATION ─────────────────────────────────────────────────────────────

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(days=7)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=ALGORITHM)

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[ALGORITHM])
        return payload.get("sub")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

class AuthRequest(BaseModel):
    email: str
    password: str

@app.post("/api/auth/register")
def register(req: AuthRequest):
    db = get_db()[DB_NAME]
    if db[COL_USERS].find_one({"email": req.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pw = bcrypt.hashpw(req.password.encode("utf-8"), bcrypt.gensalt())
    db[COL_USERS].insert_one({
        "email": req.email,
        "password": hashed_pw.decode("utf-8"),
        "created_at": datetime.utcnow()
    })
    
    token = create_access_token({"sub": req.email})
    return {"token": token, "email": req.email}

@app.post("/api/auth/login")
def login(req: AuthRequest):
    db = get_db()[DB_NAME]
    user = db[COL_USERS].find_one({"email": req.email})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid credentials")
    
    if not bcrypt.checkpw(req.password.encode("utf-8"), user["password"].encode("utf-8")):
        raise HTTPException(status_code=400, detail="Invalid credentials")
        
    token = create_access_token({"sub": req.email})
    return {"token": token, "email": req.email}

class PasswordUpdate(BaseModel):
    new_password: str

@app.put("/api/auth/password")
def update_password(req: PasswordUpdate, current_user: str = Depends(get_current_user)):
    db = get_db()[DB_NAME]
    hashed_pw = bcrypt.hashpw(req.new_password.encode("utf-8"), bcrypt.gensalt())
    res = db[COL_USERS].update_one(
        {"email": current_user},
        {"$set": {"password": hashed_pw.decode("utf-8")}}
    )
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"success": True, "message": "Password updated successfully"}

class PasswordUpdate(BaseModel):
    new_password: str

@app.put("/api/auth/password")
def update_password(req: PasswordUpdate, current_user: str = Depends(get_current_user)):
    db = get_db()[DB_NAME]
    hashed_pw = bcrypt.hashpw(req.new_password.encode("utf-8"), bcrypt.gensalt())
    res = db[COL_USERS].update_one(
        {"email": current_user},
        {"$set": {"password": hashed_pw.decode("utf-8")}}
    )
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    return {"success": True, "message": "Password updated successfully"}

# ── ROUTE ENGINE ───────────────────────────────────────────────────────────────

def get_route_engine():
    db_client = get_db()
    return RouteEngine(db_client, DB_NAME, COL_ROUTES, COL_STNS)

def get_latest_model_path():
    import glob, os
    files = glob.glob("travel_ml_model*.pkl")
    if not files: return None
    return max(files, key=os.path.getmtime)

def load_model(model_path):
    if not model_path: return None
    try:
        import joblib
        return joblib.load(model_path)
    except:
        return None

def load_graph():
    current_pkl = get_latest_model_path()
    if GraphCache.graph and GraphCache.model_path == current_pkl:
        return GraphCache.graph, GraphCache.station_names, GraphCache.stn_list
    
    engine = get_route_engine()
    engine.persona_weights = engine._load_persona_weights()
    ml_obj = load_model(current_pkl)
    graph, station_names, stn_list = engine.load_graph(ml_model=ml_obj)
    
    GraphCache.graph = graph
    GraphCache.station_names = station_names
    GraphCache.stn_list = stn_list
    GraphCache.model_path = current_pkl
    
    return graph, station_names, stn_list

@app.on_event("startup")
def startup_event():
    load_graph()

@app.get("/api/stations/search")
def search_stations(q: str, current_user: str = Depends(get_current_user)):
    graph, station_names, stn_list = load_graph()
    engine = get_route_engine()
    raw = engine.fuzzy_match(q, stn_list, top_n=15)
    
    grouped = []
    for s in raw:
        code = s["code"]
        if code.endswith("_BUS"):
            label = f"🚌 {s['name']} (Bus)"
        elif code.endswith("_FLIGHT"):
            label = f"✈️  {s['name']} (Flight)"
        else:
            label = f"🚆 {s['name']} ({code})"
        grouped.append({"code": code, "name": s["name"], "label": label})
    return {"matches": grouped}

class RouteRequest(BaseModel):
    src: str
    dst: str
    transfer_penalty: int = 35

@app.post("/api/routes/personas")
def get_routes_personas(req: RouteRequest, current_user: str = Depends(get_current_user)):
    graph, station_names, stn_list = load_graph()
    engine = get_route_engine()
    
    personas = ["budget", "fastest", "balanced"]
    results = []
    
    def _search(p):
        pidx = PIDX[p]
        edges = engine._dijkstra(graph, req.src, req.dst, pidx, req.transfer_penalty)
        return p, engine.build_result(edges, req.src, req.dst, p, station_names)

    for p in personas:
        persona, r = _search(p)
        if r:
            r["persona"] = persona
            results.append(r)
            
    return {"routes": results}

@app.post("/api/routes/distinct")
def get_routes_distinct(req: RouteRequest, current_user: str = Depends(get_current_user)):
    graph, station_names, stn_list = load_graph()
    engine = get_route_engine()
    
    scored = engine.yen_k_shortest(graph, req.src, req.dst, P_BALANCED, req.transfer_penalty, K=5)
    distinct = engine.deduplicate_paths(scored, req.src, max_keep=3)
    
    results = []
    for cost, edges in distinct:
        r = engine.build_result(edges, req.src, req.dst, "balanced", station_names)
        if r:
            results.append(r)
    return {"routes": results}

class FeedbackRequest(BaseModel):
    persona: str
    feedback: str

@app.post("/api/feedback")
def submit_feedback(req: FeedbackRequest, current_user: str = Depends(get_current_user)):
    try:
        db = get_db()[DB_NAME]
        ok, msg = apply_feedback_to_db(db, req.persona, req.feedback)
        if ok:
            return {"success": True, "message": msg}
        else:
            raise HTTPException(status_code=400, detail=msg)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class ExplainRequest(BaseModel):
    route: Dict[str, Any]
    label: str

@app.post("/api/explain")
def explain_route(req: ExplainRequest, current_user: str = Depends(get_current_user)):
    exp = generate_route_explanation(req.route, req.label)
    return {"explanation": exp}

# ── USER HISTORY & RECOMMENDATIONS ──────────────────────────────────────────

# Load the ML model safely (triggered reload)
ML_MODEL_PATH = os.path.join(os.path.dirname(__file__), "recommender.pkl")
recommender_model = None
try:
    recommender_model = joblib.load(ML_MODEL_PATH)
except Exception as e:
    print(f"Warning: Could not load recommender model. {e}")

class SaveHistoryRequest(BaseModel):
    persona: str
    route: Dict[str, Any]

@app.post("/api/history/save")
def save_route_history(req: SaveHistoryRequest, current_user: str = Depends(get_current_user)):
    db = get_db()[DB_NAME]
    # Detailed logging for the backend
    print(f"--- [SAVE PREFERENCE] ---")
    print(f"User: {current_user}")
    print(f"Persona: {req.persona}")
    print(f"Route: {req.route.get('src')} -> {req.route.get('dst')}")
    print(f"Total Price: ₹{req.route.get('price_inr')}")
    print(f"-------------------------")
    
    db[COL_HISTORY].insert_one({
        "user_email": current_user,
        "persona": req.persona.lower(),
        "src": req.route.get("src"),
        "dst": req.route.get("dst"),
        "route_summary": {
            "price": req.route.get("price_inr"),
            "time": req.route.get("time_min"),
            "dist": req.route.get("dist_km"),
            "changes": req.route.get("changes")
        },
        "timestamp": datetime.utcnow()
    })
    return {"success": True, "message": "Preferred route saved!"}

@app.get("/api/history/recommendation")
def get_user_recommendation(current_user: str = Depends(get_current_user)):
    db = get_db()[DB_NAME]
    history = list(db[COL_HISTORY].find({"user_email": current_user}).sort("timestamp", -1).limit(20))
    
    if not history:
        return {"recommended_persona": "balanced", "reason": "No history yet. Defaulting to balanced."}
    
    if recommender_model is None:
        # Fallback to statistical if model isn't loaded
        counts = {}
        for h in history:
            p = h.get("persona", "balanced")
            counts[p] = counts.get(p, 0) + 1
        top_persona = max(counts, key=counts.get)
        return {
            "recommended_persona": top_persona,
            "reason": "Based on a basic count of your previous choices (ML model unavailable)."
        }

    # Extract features from history to feed into ML model
    total_dist = 0.0
    total_price = 0.0
    total_changes = 0
    total_hour = 0
    valid_records = 0
    
    persona_counts = {"budget": 0, "fastest": 0, "balanced": 0}

    for h in history:
        p = h.get("persona", "balanced")
        persona_counts[p] = persona_counts.get(p, 0) + 1
        summary = h.get("route_summary", {})
        if "dist" in summary and "price" in summary:
            total_dist += float(summary.get("dist", 0))
            total_price += float(summary.get("price", 0))
            total_changes += int(summary.get("changes", 0))
            # Get the hour of the search/travel
            dt = h.get("timestamp", datetime.utcnow())
            total_hour += dt.hour
            valid_records += 1

    if valid_records == 0:
        return {"recommended_persona": "balanced", "reason": "Not enough feature data. Defaulting to balanced."}

    avg_dist = total_dist / valid_records
    avg_price = total_price / valid_records
    avg_changes = int(total_changes / valid_records)
    avg_hour = int(total_hour / valid_records)
    
    total_history = len(history)
    budget_pct = persona_counts.get("budget", 0) / total_history
    fastest_pct = persona_counts.get("fastest", 0) / total_history
    balanced_pct = persona_counts.get("balanced", 0) / total_history

    # Prepare for prediction (must match the trained dataframe columns exactly)
    X = pd.DataFrame([{
        "avg_dist_km": avg_dist,
        "avg_price_inr": avg_price,
        "hr_of_day": avg_hour,
        "changes": avg_changes,
        "budget_pct": budget_pct,
        "fastest_pct": fastest_pct,
        "balanced_pct": balanced_pct
    }])
    
    prediction = recommender_model.predict(X)
    top_persona = prediction[0]
    
    # Ask the LLM for a highly personalized insight based on actual history
    llm_reason = None
    try:
        llm_reason = generate_recommendation_insight(history, top_persona)
    except Exception as e:
        print(f"Groq recommendation insight failed: {e}")

    if not llm_reason:
        reasons = {
            "budget": f"Based on your habits ({int(budget_pct*100)}% budget preference) and ~{int(avg_dist)}km trips, AI recommends budget.",
            "fastest": f"Recognizing your strong preference ({int(fastest_pct*100)}%) for speed, AI recommends the fastest route.",
            "balanced": f"Balancing your habits, AI suggests a balanced route considering average price (₹{int(avg_price)}) and distance."
        }
        llm_reason = reasons.get(top_persona, "Recommended by AI based on your travel habits.")
    
    return {
        "recommended_persona": top_persona,
        "reason": llm_reason
    }
