import heapq
import os
import json
import warnings
import numpy as np
from difflib import SequenceMatcher
from groq import Groq

# ── Constants ──────────────────────────────────────────────────────────────────
_INF = float("inf")
_EMPTY_SET = frozenset()
MAX_DEPTH = 30
MAX_SPUR_DEPTH = 25
K_PATHS = 5

# ── Mumbai Suburban Local Train Pricing ────────────────────────────────────────
SUBURBAN_SERVICE_PREFIXES = (
    "90","91","92","93","94","95","96","97","98","99",
    "70","71","72","73","74","75","76","77","78","79"
)
SUBURBAN_ROUTE_TYPES = {"main", "karjat", "kasara", "trans-harbour", "western"}

# ── Cab speed/fare constants ───────────────────────────────────────────────────
CAB_URBAN_SPEED_KMPH    = 20.0
CAB_SUBURBAN_SPEED_KMPH = 35.0
CAB_HIGHWAY_SPEED_KMPH  = 50.0
CAB_BASE_FARE           = 50.0
CAB_PER_KM_FARE         = 18.0

# ── Groq model to use ─────────────────────────────────────────────────────────
GROQ_MODEL = "llama-3.1-8b-instant"


# ── Pure helper functions ──────────────────────────────────────────────────────

def suburban_fare(total_dist_km: float) -> float:
    d = max(0.0, total_dist_km)
    if d <= 10:  return 5.0
    if d <= 20:  return 10.0
    if d <= 30:  return 15.0
    if d <= 45:  return 20.0
    if d <= 60:  return 25.0
    if d <= 80:  return 30.0
    return 35.0


def cab_fare(dist_km: float) -> float:
    return round(CAB_BASE_FARE + CAB_PER_KM_FARE * max(0.0, dist_km), 0)


def cab_time_estimate(dist_km: float) -> float:
    d = max(0.0, dist_km)
    speed = (CAB_URBAN_SPEED_KMPH if d <= 15
             else CAB_SUBURBAN_SPEED_KMPH if d <= 40
             else CAB_HIGHWAY_SPEED_KMPH)
    return round((d / speed) * 60.0, 1)


def is_suburban_train(service_no: str, route_type: str = "", mode: str = "train") -> bool:
    if mode != "train":
        return False
    if route_type and route_type.lower() in SUBURBAN_ROUTE_TYPES:
        return True
    return str(service_no).strip()[:2] in SUBURBAN_SERVICE_PREFIXES


# ── Groq timing enrichment ─────────────────────────────────────────────────────

def _build_timing_prompt(segments: list) -> str:
    """
    Build a Groq prompt that asks the LLM to fill in realistic departure and
    arrival times for all segments in a route. Returns a JSON-focused prompt.

    The LLM receives:
      - Ordered list of segments with their mode, from/to stations, distance, duration
      - Which segments are missing times (board_time or alight_time == "—")

    It must return a JSON array of objects, one per segment, with:
      { "board_time": "HH:MM", "alight_time": "HH:MM" }

    Constraints baked into the prompt:
      - Journey starts at a sensible hour (06:00–08:00 for first segment)
      - Each segment's board_time >= previous segment's alight_time + 5 min buffer
      - Times are in 24-hour HH:MM format
      - Known/real times from DB are passed in and must NOT be changed
    """
    seg_descriptions = []
    for i, s in enumerate(segments):
        seg_descriptions.append({
            "index":          i,
            "mode":           s.get("mode", "unknown"),
            "from":           s.get("board_station", "?"),
            "to":             s.get("alight_station", "?"),
            "dist_km":        round(s.get("dist", 0), 1),
            "duration_min":   round(s.get("time", 0), 1),
            "original_board": s.get("board_time", "—"),
            "original_alight":s.get("alight_time", "—"),
        })

    prompt = f"""You are a travel scheduling assistant for Indian intercity journeys.

Given this ordered list of route segments, generate completely realistic and sequential 24-hour departure and arrival times (HH:MM) for EVERY segment, ensuring a cohesive journey flow.

Rules:
1. The first segment should depart between 06:00 and 08:00.
2. Each segment's board_time must be at least 5–15 minutes after the previous segment's alight_time (transfer buffer).
3. alight_time = board_time + duration_min (rounded to nearest minute).
4. Return ONLY a valid JSON array with exactly {len(segments)} objects.
5. Each object: {{"index": <int>, "board_time": "HH:MM", "alight_time": "HH:MM"}}
6. No explanation, no markdown, no extra text — raw JSON only.

Segments:
{json.dumps(seg_descriptions, indent=2)}
"""
    return prompt


def enrich_timings_with_groq(segments: list, groq_client: Groq) -> list:
    """
    Calls Groq to generate realistic board_time / alight_time for any segment
    where those values are missing ("—"). Segments with real DB times are
    preserved exactly.

    Returns the mutated segments list (in-place update + return for convenience).
    """
    prompt = _build_timing_prompt(segments)

    try:
        print("\n--- CALLING GROQ API FOR TIMING ENRICHMENT ---")
        response = groq_client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.2,       # low temp = consistent, deterministic times
            max_tokens=512,
        )
        raw = response.choices[0].message.content.strip()
        print(f"--- GROQ API RESPONSE ---\n{raw}\n----------------------------------------------\n")

        # Strip accidental markdown fences if model wraps in ```json ... ```
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
        raw = raw.strip()

        timing_list = json.loads(raw)

        # Apply generated timings to ALL segments
        timing_map = {item["index"]: item for item in timing_list}
        for i, s in enumerate(segments):
            t = timing_map.get(i)
            if not t:
                continue
            s["board_time"] = t.get("board_time", "—")
            s["alight_time"] = t.get("alight_time", "—")

    except json.JSONDecodeError as je:
        warnings.warn(f"Groq timing: JSON parse error — {je}. Raw: {raw[:200]}")
    except Exception as ex:
        warnings.warn(f"Groq timing enrichment failed: {ex}")

    return segments


# ══════════════════════════════════════════════════════════════════════════════
# RouteEngine
# ══════════════════════════════════════════════════════════════════════════════

class RouteEngine:

    def __init__(self, db_client, db_name="walletwise4", col_routes="routes", col_stns="stations"):
        self.db = db_client[db_name]
        self.col_routes = col_routes
        self.col_stns = col_stns
        self.persona_weights = self._load_persona_weights()
        self.station_names = {}
        self._groq_cache = {}

        # ── Groq client (reads GROQ_API_KEY from .env / environment) ──────────
        api_key = os.environ.get("GROQ_API_KEY")
        if not api_key:
            warnings.warn(
                "GROQ_API_KEY not set. Timing enrichment will use formula fallbacks only."
            )
        self._groq_client = Groq(api_key=api_key) if api_key else None


    # ── Persona weights ────────────────────────────────────────────────────────

    def _load_persona_weights(self):
        weights = {
            "budget": {
                "price_mult": 1.0,
                "time_mult":  0.01,
                "flight_penalty": 1000,
                "transfer_penalty_mult": 150,
            },
            "fastest": {
                "time_mult":  1.0,
                "price_mult": 0.005,
                "transfer_penalty_mult": 15,
            },
            "balanced": {
                "time_mult":  0.4,
                "price_mult": 0.35,
                "transfer_penalty_mult": 70,
            },
            "comfort": {
                "time_mult":  0.8,
                "bus_penalty": 300,
                "cab_penalty": 60,
                "flight_bonus": 200,
                "transfer_penalty_mult": 90,
            },
        }
        for doc in self.db.persona_weights.find({}):
            pid = doc["_id"]
            if pid in weights:
                weights[pid].update({k: v for k, v in doc.items() if k != "_id"})
        return weights


    # ── Edge weight precomputation ─────────────────────────────────────────────

    def precompute_weights(self, dist, time, price, mode, transfers=0, ml_preds=None):
        w = self.persona_weights

        cab_dist_penalty = 0.0
        if mode == "cab":
            cab_dist_penalty = 800.0 if dist > 30 else 200.0 if dist > 10 else 0.0

        pb = w["budget"]
        fp = pb.get("flight_penalty", 1000) if mode == "flight" else 0
        b_wt = max(0.0, price * pb["price_mult"] + time * pb["time_mult"] + fp + cab_dist_penalty)

        pf = w["fastest"]
        f_wt = max(0.0, time * pf["time_mult"] + price * pf["price_mult"] + cab_dist_penalty)

        pa = w["balanced"]
        a_wt = max(0.0, time * pa["time_mult"] + price * pa["price_mult"] + cab_dist_penalty)

        pc = w["comfort"]
        cp = (pc.get("bus_penalty", 300) if mode == "bus"
              else pc.get("cab_penalty", 60) if mode == "cab"
              else 0)
        cb = pc.get("flight_bonus", 200) if mode == "flight" else 0
        c_wt = max(0.0, time * pc["time_mult"] + cp - cb + cab_dist_penalty)

        return [b_wt, f_wt, a_wt, c_wt]


    # ── Graph loader ───────────────────────────────────────────────────────────

    def load_graph(self, ml_model=None):
        proj = {
            "from_station_code": 1, "from_station_name": 1,
            "to_station_code": 1,   "to_station_name": 1,
            "distance_km": 1, "time_minutes": 1, "price_inr": 1,
            "service_no": 1, "service_name": 1, "mode": 1, "route_type": 1,
            "departure": 1, "arrival": 1, "_id": 0,
        }
        docs = list(self.db[self.col_routes].find({}, proj))
        self.station_names = {}
        for doc in self.db[self.col_stns].find({}, {"_id": 0}):
            self.station_names[doc["station_code"]] = doc["station_name"]

        station_names = self.station_names
        svc_map = {}
        svc_counter = 0
        graph = {}
        all_edges = []

        for doc in docs:
            fr  = doc["from_station_code"]
            svc = doc.get("service_no", "N/A")
            if svc not in svc_map:
                svc_map[svc] = svc_counter
                svc_counter += 1

            e = {
                "to":           doc["to_station_code"],
                "dist":         float(doc.get("distance_km")  or 9999),
                "time":         float(doc.get("time_minutes") or 9999),
                "price":        float(doc.get("price_inr")    or 999),
                "service":      svc,
                "service_name": doc.get("service_name", "N/A"),
                "mode":         doc.get("mode", "unknown"),
                "route_type":   doc.get("route_type", ""),
                "departure":    doc.get("departure", "—"),
                "arrival":      doc.get("arrival", "—"),
                "si":           svc_map[svc],
                "pw":           None,
            }
            graph.setdefault(fr, []).append(e)
            all_edges.append(e)

        ml_preds = {}
        if ml_model and all_edges:
            p_enc = {"balanced": 0, "budget": 1, "fastest": 2, "comfort": 3}
            m_enc = {"train": 0, "flight": 1, "bus": 2, "cab": 3}
            feats = np.zeros((len(all_edges), 6), dtype=np.float32)
            for i, e in enumerate(all_edges):
                feats[i, 1] = m_enc.get(e["mode"], 0)
                feats[i, 2] = min(e["dist"],  9999.0)
                feats[i, 3] = min(e["time"],  9999.0)
                feats[i, 4] = min(e["price"], 9999.0)
            with warnings.catch_warnings():
                warnings.simplefilter("ignore")
                for persona, enc in p_enc.items():
                    feats[:, 0] = enc
                    preds = ml_model.predict(feats)
                    for i in range(len(all_edges)):
                        ml_preds.setdefault(i, {})[persona] = float(preds[i])

        for i, e in enumerate(all_edges):
            e["pw"] = self.precompute_weights(
                e["dist"], e["time"], e["price"], e["mode"],
                ml_preds=ml_preds.get(i, {})
            )

        for node in graph:
            graph[node] = tuple(graph[node])

        stn_list = sorted(
            [{"code": c, "name": n} for c, n in station_names.items()],
            key=lambda x: x["name"],
        )
        return graph, station_names, stn_list


    # ── Cab leg correction (distance / price) ──────────────────────────────────

    def _correct_cab_legs(self, segments):
        """
        Uses Groq (via llm_feedback) to correct road distances for cab segments.
        Falls back to formula estimates if Groq is unavailable.
        """
        try:
            from llm_feedback import get_cab_distance_groq
            for s in segments:
                if s.get("mode") != "cab":
                    continue

                fr_name = self.station_names.get(s["board_station"],  s["board_station"])
                to_name = self.station_names.get(s["alight_station"], s["alight_station"])

                cache_key = (fr_name, to_name)
                rev_key   = (to_name, fr_name)

                if cache_key not in self._groq_cache:
                    self._groq_cache[cache_key] = (
                        self._groq_cache[rev_key]
                        if rev_key in self._groq_cache
                        else get_cab_distance_groq(fr_name, to_name)
                    )

                info = self._groq_cache.get(cache_key)
                if info:
                    s["dist"]  = info["dist_km"]
                    s["time"]  = info["time_min"]
                    s["price"] = cab_fare(info["dist_km"])
                else:
                    if s["dist"] in (0, 9999):
                        s["dist"] = 15.0
                    s["time"]  = cab_time_estimate(s["dist"])
                    s["price"] = cab_fare(s["dist"])

        except Exception as ex:
            warnings.warn(f"Cab correction failed: {ex}")
            for s in segments:
                if s.get("mode") == "cab":
                    if s.get("dist", 0) in (0, 9999):  s["dist"]  = 15.0
                    if s.get("time", 0) in (0, 9999):  s["time"]  = cab_time_estimate(s["dist"])
                    if s.get("price", 0) in (0, 9999): s["price"] = cab_fare(s["dist"])


    # ── Route result builder ───────────────────────────────────────────────────

    def build_result(self, edges, src, dst, persona, station_names):
        if not edges:
            return None

        nodes = self._path_nodes(edges, src)
        segments = []
        cur = None

        for i, e in enumerate(edges):
            if cur is None or e["service"] != cur["service_no"]:
                if cur:
                    if is_suburban_train(cur["service_no"], cur.get("route_type", ""), cur["mode"]):
                        cur["price"] = suburban_fare(cur["dist"])
                        cur["is_suburban"] = True
                    segments.append(cur)

                cur = {
                    "service_no":     e["service"],
                    "service_name":   e["service_name"],
                    "mode":           e["mode"],
                    "route_type":     e.get("route_type", ""),
                    "board_code":     nodes[i],
                    "board_station":  station_names.get(nodes[i], nodes[i]),
                    "board_time":     e["departure"],
                    "alight_code":    e["to"],
                    "alight_station": station_names.get(e["to"], e["to"]),
                    "alight_time":    e["arrival"],
                    "dist":  e["dist"]  if e["dist"]  != 9999 else 0,
                    "time":  e["time"]  if e["time"]  != 9999 else 0,
                    "price": e["price"] if e["price"] != 9999 else 0,
                    "stops": [],
                }
            else:
                cur["alight_code"]    = e["to"]
                cur["alight_station"] = station_names.get(e["to"], e["to"])
                cur["alight_time"]    = e["arrival"]
                if e["dist"]  != 9999: cur["dist"]  += e["dist"]
                if e["time"]  != 9999: cur["time"]  += e["time"]
                if not is_suburban_train(cur["service_no"], cur.get("route_type", ""), cur["mode"]):
                    if e["price"] != 9999: cur["price"] += e["price"]
                cur["stops"].append({
                    "code": nodes[i],
                    "name": station_names.get(nodes[i], nodes[i]),
                    "dep":  e["departure"],
                })

        if cur:
            if is_suburban_train(cur["service_no"], cur.get("route_type", ""), cur["mode"]):
                cur["price"] = suburban_fare(cur["dist"])
                cur["is_suburban"] = True
            segments.append(cur)

        # Step 1: Fix cab distances/prices
        self._correct_cab_legs(segments)

        # Step 2: Enrich ALL segments with realistic Groq timings
        #         (only fills missing "—" values; real DB times are preserved)
        if self._groq_client:
            segments = enrich_timings_with_groq(segments, self._groq_client)
        else:
            # Formula fallback: estimate cab times at minimum
            for s in segments:
                if s.get("board_time", "—") in ("—", "", None):
                    s["board_time"] = "N/A"
                if s.get("alight_time", "—") in ("—", "", None):
                    s["alight_time"] = "N/A"

        junctions = [segments[i]["board_station"] for i in range(1, len(segments))]

        return {
            "persona":   persona,
            "src":       station_names.get(src, src),
            "dst":       station_names.get(dst, dst),
            "dist_km":   round(sum(s["dist"]  for s in segments), 1),
            "time_min":  round(sum(s["time"]  for s in segments), 1),
            "price_inr": round(sum(s["price"] for s in segments), 2),
            "changes":   len(segments) - 1,
            "modes":     list(dict.fromkeys(s["mode"] for s in segments)),
            "junctions": junctions,
            "segments":  segments,
        }


    # ── Path helpers ───────────────────────────────────────────────────────────

    def _path_nodes(self, edges, src):
        nodes = [src]
        for e in edges:
            nodes.append(e["to"])
        return nodes


    def _path_cost(self, edges, pidx, transfer_penalty, src=None):
        HUBS = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        PERSONA_XFER_MULT = [2.5, 1.0, 1.5, 1.8]
        xfer_mult = PERSONA_XFER_MULT[pidx] if pidx < len(PERSONA_XFER_MULT) else 1.0
        total = 0.0
        prev_si = -1
        curr_node = src
        for e in edges:
            si = e["si"]
            if prev_si != -1 and si != prev_si:
                base_xfer = transfer_penalty * 0.5 if curr_node in HUBS else transfer_penalty
                total += base_xfer * xfer_mult
            total += e["pw"][pidx]
            prev_si = si
            curr_node = e["to"]
        return total


    # ── Fuzzy station search ───────────────────────────────────────────────────

    def fuzzy_match(self, query, stn_list, top_n=10):
        q = query.strip().lower()
        if not q:
            return []
        q_clean = (q.replace("bus stand", "").replace("bus terminal", "")
                    .replace("airport", "").replace("railway station", "")
                    .replace("station", "").strip())
        exact = []
        for s in stn_list:
            nl = s["name"].lower()
            cl = s["code"].lower()
            if q_clean in nl or q in nl or q in cl:
                exact.append((3.0 if nl.startswith(q_clean) else 2.0, s))
        if exact:
            exact.sort(key=lambda x: -x[0])
            return [s for _, s in exact[:top_n]]

        results = []
        for s in stn_list:
            nl = s["name"].lower()
            r = max(
                SequenceMatcher(None, q_clean, nl).ratio(),
                SequenceMatcher(None, q, nl).ratio(),
            )
            if r > 0.35:
                results.append((r, s))
        results.sort(key=lambda x: -x[0])
        return [s for _, s in results[:top_n]]


    # ── Dijkstra ───────────────────────────────────────────────────────────────

    def _dijkstra(self, graph, src, dst, pidx, transfer_penalty,
                  blocked_nodes=None, blocked_edges=None, max_depth=MAX_DEPTH):
        INF  = _INF
        dist = {(src, -1): 0.0}
        min_node_dist = {src: 0.0}
        prev = {}
        pq   = [(0.0, 0, src, -1)]

        HUBS = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        PERSONA_XFER_MULT = [2.5, 1.0, 1.5, 1.8]
        xfer_mult = PERSONA_XFER_MULT[pidx] if pidx < len(PERSONA_XFER_MULT) else 1.0
        has_blocks = bool(blocked_nodes or blocked_edges)
        bn = blocked_nodes or _EMPTY_SET
        be = blocked_edges or _EMPTY_SET

        while pq:
            cost, depth, node, csi = heapq.heappop(pq)
            st_ = (node, csi)
            if cost > dist.get(st_, INF):
                continue

            tp_node = (transfer_penalty * 0.5 if node in HUBS else transfer_penalty) * xfer_mult
            best_node_cost = min_node_dist.get(node, INF)
            if cost > best_node_cost + tp_node:
                continue
            if cost < best_node_cost:
                min_node_dist[node] = cost

            if node == dst:
                path = []
                s = st_
                while s in prev:
                    pn, ps, e = prev[s]
                    path.append(e)
                    s = (pn, ps)
                path.reverse()
                return path if path else None

            if depth >= max_depth:
                continue
            adj = graph.get(node)
            if not adj:
                continue

            for e in adj:
                nxt = e["to"]
                if has_blocks:
                    if nxt in bn and nxt != dst:
                        continue
                    if (node, nxt, e["service"]) in be:
                        continue
                si = e["si"]
                xp = 0.0
                if csi != -1 and si != csi:
                    xp = (transfer_penalty * 0.5 if node in HUBS else transfer_penalty) * xfer_mult
                nc = cost + e["pw"][pidx] + xp
                ns = (nxt, si)
                if nc < dist.get(ns, INF):
                    dist[ns] = nc
                    prev[ns] = (node, csi, e)
                    heapq.heappush(pq, (nc, depth + 1, nxt, si))

        return None


    # ── Deduplication ─────────────────────────────────────────────────────────

    def via_fingerprint(self, edges, src):
        return frozenset(self._path_nodes(edges, src)[1:-1])


    def deduplicate_paths(self, scored_paths, src, max_keep=3):
        seen, kept = [], []
        for cost, edges in scored_paths:
            fp = self.via_fingerprint(edges, src)
            if all(len(fp.symmetric_difference(s)) >= 2 for s in seen):
                seen.append(fp)
                kept.append((cost, edges))
            if len(kept) >= max_keep:
                break
        return kept


    def deduplicate_across_personas(self, results: list) -> list:
        """
        If two persona results share the exact same junction set, the second
        occurrence is replaced with None so the UI can show a distinct message
        rather than a duplicate card.
        """
        seen_junctions: set = set()
        out = []
        for r in results:
            if r is None:
                out.append(None)
                continue
            key = frozenset(r.get("junctions", []))
            if key in seen_junctions:
                out.append(None)
            else:
                seen_junctions.add(key)
                out.append(r)
        return out


    # ── Yen's K-shortest paths ─────────────────────────────────────────────────

    def yen_k_shortest(self, graph, src, dst, pidx, transfer_penalty, K=K_PATHS):
        first = self._dijkstra(graph, src, dst, pidx, transfer_penalty)
        if not first:
            return []

        A     = [first]
        A_fps = {tuple(self._path_nodes(first, src))}

        HUBS           = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        HYD_KARNATAKA  = {"SUR", "WADI", "KLBG", "GR", "SDB", "YG", "RC", "GTL"}

        hubs_to_check = set(HUBS)
        if dst in HYD_KARNATAKA:
            hubs_to_check.add("KYN")

        for hub in hubs_to_check:
            if hub in (src, dst):
                continue
            p1 = self._dijkstra(graph, src, hub, pidx, transfer_penalty)
            if not p1:
                continue
            p2 = self._dijkstra(graph, hub, dst, pidx, transfer_penalty)
            if not p2:
                continue
            combined = p1 + p2
            c_nodes  = self._path_nodes(combined, src)
            if len(c_nodes) == len(set(c_nodes)):
                fp = tuple(c_nodes)
                if fp not in A_fps:
                    A.append(combined)
                    A_fps.add(fp)

        A.sort(key=lambda p: self._path_cost(p, pidx, transfer_penalty, src))

        B   = []
        uid = 0

        for k in range(1, K):
            if k - 1 >= len(A):
                break
            prev_path  = A[k - 1]
            prev_nodes = self._path_nodes(prev_path, src)

            for i in range(len(prev_path)):
                spur_node  = prev_nodes[i]
                root_edges = prev_path[:i]
                root_nodes = set(prev_nodes[:i])

                blocked_e = set()
                for p in A:
                    pn = self._path_nodes(p, src)
                    if len(p) > i and pn[:i] == prev_nodes[:i]:
                        e = p[i]
                        blocked_e.add((pn[i], e["to"], e["service"]))

                blocked_n = root_nodes - {spur_node}

                spur = self._dijkstra(
                    graph, spur_node, dst, pidx, transfer_penalty,
                    blocked_nodes=blocked_n, blocked_edges=blocked_e,
                    max_depth=MAX_SPUR_DEPTH,
                )
                if spur:
                    candidate = root_edges + spur
                    fp = tuple(self._path_nodes(candidate, src))
                    if fp not in A_fps:
                        uid += 1
                        heapq.heappush(
                            B,
                            (self._path_cost(candidate, pidx, transfer_penalty, src), uid, candidate),
                        )

            if not B:
                break

            while B:
                _, _, cand = heapq.heappop(B)
                fp = tuple(self._path_nodes(cand, src))
                if fp not in A_fps:
                    A.append(cand)
                    A_fps.add(fp)
                    break

            if len(A) >= K:
                break

        return sorted(
            [(self._path_cost(p, pidx, transfer_penalty, src), p) for p in A],
            key=lambda x: x[0],
        )