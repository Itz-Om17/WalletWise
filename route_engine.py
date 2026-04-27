import heapq
import numpy as np
import warnings
from difflib import SequenceMatcher

# ── Constants ──────────────────────────────────────────────────────────────────
_INF = float("inf")
_EMPTY_SET = frozenset()
MAX_DEPTH = 30
MAX_SPUR_DEPTH = 25
K_PATHS = 5

# ── Mumbai Suburban Local Train Pricing ────────────────────────────────────────
# These service-number prefixes identify Mumbai EMU suburban locals (not intercity).
# Source: Indian Railways suburban numbering: 95xxx/96xxx = Mumbai local EMUs.
SUBURBAN_SERVICE_PREFIXES = ("90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79")

# Route types that indicate a suburban/local train journey
SUBURBAN_ROUTE_TYPES = {"main", "karjat", "kasara", "trans-harbour", "western"}

def suburban_fare(total_dist_km: float) -> float:
    """
    Return the correct Mumbai suburban second-class single-journey fare.
    Based on Western/Central Railway fare slabs (2024).
    These are the TOTAL journey fares — never summed per-segment.

    Slab reference (2nd class, non-AC):
      0–10 km  →  ₹5
     11–20 km  →  ₹10
     21–30 km  →  ₹15
     31–45 km  →  ₹20
     46–60 km  →  ₹25
     61–80 km  →  ₹30
      > 80 km  →  ₹35  (edge-of-suburban limit)
    """
    d = max(0.0, total_dist_km)
    if d <= 10:  return 5.0
    if d <= 20:  return 10.0
    if d <= 30:  return 15.0
    if d <= 45:  return 20.0
    if d <= 60:  return 25.0
    if d <= 80:  return 30.0
    return 35.0


def is_suburban_train(service_no: str, route_type: str = "", mode: str = "train") -> bool:
    """
    Returns True if this edge belongs to a Mumbai suburban EMU local.
    Detection priority:
      1. route_type in SUBURBAN_ROUTE_TYPES  (most reliable — set during data load)
      2. service_no prefix 95xxx / 96xxx     (EMU local numbering)
    """
    if mode != "train":
        return False
    if route_type and route_type.lower() in SUBURBAN_ROUTE_TYPES:
        return True
    svc = str(service_no).strip()
    return svc[:2] in SUBURBAN_SERVICE_PREFIXES

class RouteEngine:
    def __init__(self, db_client, db_name="walletwise4", col_routes="routes", col_stns="stations"):
        self.db = db_client[db_name]
        self.col_routes = col_routes
        self.col_stns = col_stns
        # Real-time base multipliers fetched from DB to allow ML adjustments
        self.persona_weights = self._load_persona_weights()
        self.station_names = {}   # To be populated during load_graph
        self._groq_cache = {}     # Pre-session/instance level cache for Groq distances

    def _load_persona_weights(self):
        # Default safety fallbacks identical to original heuristics
        weights = {
            # transfer_penalty_mult: per-transfer cost added during edge weight precomputation
            # For budget: we want fewest transfers at low price, so penalise each transfer heavily
            "budget":   {"price_mult": 0.7, "time_mult": 0.03, "flight_penalty": 800, "transfer_penalty_mult": 120},
            "fastest":  {"time_mult": 1.0,  "price_mult": 0.01, "transfer_penalty_mult": 40},
            "balanced": {"time_mult": 0.5,  "price_mult": 0.15, "transfer_penalty_mult": 60},
            "comfort":  {"time_mult": 1.0,  "bus_penalty": 250, "cab_penalty": 80, "flight_bonus": 150, "transfer_penalty_mult": 80}
        }
        for doc in self.db.persona_weights.find({}):
            pid = doc["_id"]
            if pid in weights:
                weights[pid].update({k: v for k, v in doc.items() if k != "_id"})
        return weights

    def precompute_weights(self, dist, time, price, mode, transfers=0, ml_preds=None):
        w = self.persona_weights

        # ── Cab realism guard ─────────────────────────────────────────────────
        # Cab edges are ONLY valid as short city-hub transfer links (train↔airport,
        # train↔bus-stand etc). They should never "win" as a primary long-distance
        # mode. We apply a steep distance-based penalty so Dijkstra only picks a
        # cab when no reasonable train/bus alternative exists.
        #   dist ≤ 10 km  → no penalty   (legitimate intra-city hop)
        #   dist 10–30 km → small penalty (airport transfer range)
        #   dist > 30 km  → heavy penalty (cab is unrealistic, avoid strongly)
        cab_dist_penalty = 0.0
        if mode == "cab":
            if dist > 30:
                cab_dist_penalty = 800.0   # effectively blocks very long cab routes
            elif dist > 10:
                cab_dist_penalty = 200.0   # moderate: prefer train/bus if available

        # Budget
        pb = w["budget"]
        fp = pb.get("flight_penalty", 800) if mode == "flight" else 0
        non_train_surcharge_b = pb.get("transfer_penalty_mult", 120) * 0.15 if mode not in ("train",) else 0
        b_wt = max(0.0, price * pb["price_mult"] + time * pb["time_mult"] + fp + non_train_surcharge_b + cab_dist_penalty)

        # Fastest — previously had ZERO cab penalty, causing cabs to win over trains
        # for any journey where cab time < train time, even at absurd distances.
        pf = w["fastest"]
        f_wt = max(0.0, time * pf["time_mult"] + price * pf["price_mult"] + cab_dist_penalty)

        # Balanced
        pa = w["balanced"]
        a_wt = max(0.0, time * pa["time_mult"] + price * pa["price_mult"] + cab_dist_penalty)

        # Comfort
        pc = w["comfort"]
        cp = pc.get("bus_penalty", 250) if mode == "bus" else pc.get("cab_penalty", 80) if mode == "cab" else 0
        cb = pc.get("flight_bonus", 150) if mode == "flight" else 0
        c_wt = max(0.0, time * pc["time_mult"] + cp - cb + cab_dist_penalty)

        h = [b_wt, f_wt, a_wt, c_wt]

        if ml_preds:
            names = ["budget", "fastest", "balanced", "comfort"]

        return h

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
        
        station_names = self.station_names  # Backwards compatibility within method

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
                e["dist"], e["time"], e["price"], e["mode"], ml_preds=ml_preds.get(i, {})
            )

        # On-demand correction moved to build_result to optimize startup time and reduce API costs.


        for node in graph:
            graph[node] = tuple(graph[node])

        stn_list = sorted(
            [{"code": c, "name": n} for c, n in station_names.items()],
            key=lambda x: x["name"],
        )

        return graph, station_names, stn_list


    def _correct_cab_legs(self, segments):
        """
        Calls Groq LLM on-demand to correct road distances for any cab segments
        in the final path. This replaces the expensive startup-time loop.
        """
        try:
            from llm_feedback import get_cab_distance_groq
            for s in segments:
                if s.get("mode") != "cab":
                    continue
                
                fr_node = s["board_station"]
                to_node = s["alight_station"]
                fr_name = self.station_names.get(fr_node, fr_node)
                to_name = self.station_names.get(to_node, to_node)
                
                cache_key = (fr_name, to_name)
                rev_key   = (to_name, fr_name)
                
                if cache_key not in self._groq_cache:
                    if rev_key in self._groq_cache:
                        self._groq_cache[cache_key] = self._groq_cache[rev_key]
                    else:
                        # Fetch from Groq
                        info = get_cab_distance_groq(fr_name, to_name)
                        self._groq_cache[cache_key] = info
                
                info = self._groq_cache.get(cache_key)
                if info:
                    s["dist"]  = info["dist_km"]
                    s["time"]  = info["time_min"]
                    s["price"] = round(25 + 14 * info["dist_km"], 0)
        except Exception as e:
            warnings.warn(f"On-demand cab correction failed: {e}")



    def build_result(self, edges, src, dst, persona, station_names):
        if not edges: return None
        nodes = self._path_nodes(edges, src)
        segments = []
        cur = None

        for i, e in enumerate(edges):
            if cur is None or e["service"] != cur["service_no"]:
                if cur:
                    # ── Finalise price for the completed segment ──────────────
                    # For suburban local trains: ignore the summed per-edge prices
                    # (which use IRCTC intercity formula) and compute a single
                    # correct fare from the total segment distance instead.
                    if is_suburban_train(cur["service_no"], route_type=cur.get("route_type", ""), mode=cur["mode"]):
                        cur["price"] = suburban_fare(cur["dist"])
                        cur["is_suburban"] = True
                    segments.append(cur)

                cur = {
                    "service_no":     e["service"],
                    "service_name":   e["service_name"],
                    "mode":           e["mode"],
                    "board_station":  station_names.get(nodes[i], nodes[i]),
                    "board_time":     e["departure"],
                    "alight_station": station_names.get(e["to"], e["to"]),
                    "alight_time":    e["arrival"],
                    "dist":  e["dist"]  if e["dist"]  != 9999 else 0,
                    "time":  e["time"]  if e["time"]  != 9999 else 0,
                    # Start with first-edge price; will be overridden for suburban
                    "price": e["price"] if e["price"] != 9999 else 0,
                    "stops": [],
                }
            else:
                cur["alight_station"] = station_names.get(e["to"], e["to"])
                cur["alight_time"]    = e["arrival"]
                if e["dist"]  != 9999: cur["dist"]  += e["dist"]
                if e["time"]  != 9999: cur["time"]  += e["time"]
                # ── KEY FIX: do NOT sum prices for suburban trains ────────────
                # We accumulate dist above; the correct fare is computed once
                # from total dist when the segment closes (see finalise block).
                # For non-suburban modes (intercity train, bus, flight, cab)
                # summing per-leg prices is correct, so keep existing behaviour.
                if not is_suburban_train(cur["service_no"], route_type=cur.get("route_type", ""), mode=cur["mode"]):
                    if e["price"] != 9999: cur["price"] += e["price"]
                cur["stops"].append({"code": station_names.get(nodes[i], nodes[i]), "dep": e["departure"]})

        # ── Finalise the last open segment ───────────────────────────────────
        if cur:
            if is_suburban_train(cur["service_no"], route_type=cur.get("route_type", ""), mode=cur["mode"]):
                cur["price"] = suburban_fare(cur["dist"])
                cur["is_suburban"] = True
            segments.append(cur)

        # ── On-demand Cab Distance Correction ────────────────────────────────
        self._correct_cab_legs(segments)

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

    def _path_nodes(self, edges, src):
        nodes = [src]
        for e in edges:
            nodes.append(e["to"])
        return nodes

    def _path_cost(self, edges, pidx, transfer_penalty, src=None):
        HUBS = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        # Per-persona transfer multiplier: budget travellers hate transfers most
        PERSONA_XFER_MULT = [2.5, 1.0, 1.5, 1.8]  # [budget, fastest, balanced, comfort]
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

    def fuzzy_match(self, query, stn_list, top_n=10):
        q = query.strip().lower()
        if not q: return []
        q_clean = q.replace("bus stand", "").replace("bus terminal", "").replace("airport", "").replace("railway station", "").replace("station", "").strip()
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
            if r > 0.35: results.append((r, s))
        results.sort(key=lambda x: -x[0])
        return [s for _, s in results[:top_n]]

    def _dijkstra(self, graph, src, dst, pidx, transfer_penalty,
                  blocked_nodes=None, blocked_edges=None, max_depth=MAX_DEPTH):
        INF   = _INF
        dist  = {(src, -1): 0.0}
        min_node_dist = {src: 0.0}
        prev  = {}
        pq    = [(0.0, 0, src, -1)]

        has_blocks = bool(blocked_nodes or blocked_edges)
        HUBS = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        # Budget (pidx=0) pays 2.5x the transfer penalty; fastest (1) pays 1x; balanced (2) 1.5x; comfort (3) 1.8x
        PERSONA_XFER_MULT = [2.5, 1.0, 1.5, 1.8]
        xfer_mult = PERSONA_XFER_MULT[pidx] if pidx < len(PERSONA_XFER_MULT) else 1.0

        if has_blocks:
            bn = blocked_nodes or _EMPTY_SET
            be = blocked_edges or _EMPTY_SET

            while pq:
                cost, depth, node, csi = heapq.heappop(pq)
                st_ = (node, csi)
                if cost > dist.get(st_, INF): continue

                tp_node = (transfer_penalty * 0.5 if node in HUBS else transfer_penalty) * xfer_mult
                best_node_cost = min_node_dist.get(node, INF)
                if cost > best_node_cost + tp_node: continue
                if cost < best_node_cost: min_node_dist[node] = cost

                if node == dst:
                    path = []
                    s = st_
                    while s in prev:
                        pn, ps, e = prev[s]
                        path.append(e)
                        s = (pn, ps)
                    path.reverse()
                    return path if path else None
                if depth >= max_depth: continue
                adj = graph.get(node)
                if not adj: continue
                for e in adj:
                    nxt = e["to"]
                    if nxt in bn and nxt != dst: continue
                    if (node, nxt, e["service"]) in be: continue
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
        else:
            while pq:
                cost, depth, node, csi = heapq.heappop(pq)
                st_ = (node, csi)
                if cost > dist.get(st_, INF): continue

                tp_node = (transfer_penalty * 0.5 if node in HUBS else transfer_penalty) * xfer_mult
                best_node_cost = min_node_dist.get(node, INF)
                if cost > best_node_cost + tp_node: continue
                if cost < best_node_cost: min_node_dist[node] = cost

                if node == dst:
                    path = []
                    s = st_
                    while s in prev:
                        pn, ps, e = prev[s]
                        path.append(e)
                        s = (pn, ps)
                    path.reverse()
                    return path if path else None
                if depth >= max_depth: continue
                adj = graph.get(node)
                if not adj: continue
                for e in adj:
                    nxt = e["to"]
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

    def via_fingerprint(self, edges, src):
        nodes = self._path_nodes(edges, src)
        return frozenset(nodes[1:-1])

    def deduplicate_paths(self, scored_paths, src, max_keep=3):
        seen, kept = [], []
        for cost, edges in scored_paths:
            fp = self.via_fingerprint(edges, src)
            if all(len(fp.symmetric_difference(s)) >= 2 for s in seen):
                seen.append(fp)
                kept.append((cost, edges))
            if len(kept) >= max_keep: break
        return kept

    def yen_k_shortest(self, graph, src, dst, pidx, transfer_penalty, K=K_PATHS):
        first = self._dijkstra(graph, src, dst, pidx, transfer_penalty)
        if not first: return []

        A     = [first]
        A_fps = {tuple(self._path_nodes(first, src))}
        
        # ── HUB AUGMENTATION & KALYAN MANDATORY CHECK ──
        HUBS = {"CSMT", "DR", "TNA", "KYN", "PUNE"}
        HYD_KARNATAKA = {"SUR", "WADI", "KLBG", "GR", "SDB", "YG", "RC", "GTL"}
        
        hubs_to_check = set(HUBS)
        if dst in HYD_KARNATAKA:
            hubs_to_check.add("KYN")
            
        for hub in hubs_to_check:
            if hub in (src, dst): continue
            p1 = self._dijkstra(graph, src, hub, pidx, transfer_penalty)
            if not p1: continue
            
            p2 = self._dijkstra(graph, hub, dst, pidx, transfer_penalty)
            if not p2: continue
            
            combined = p1 + p2
            
            # Simple cycle checking (no duplicate stations allowed)
            c_nodes = self._path_nodes(combined, src)
            if len(c_nodes) == len(set(c_nodes)):
                fp = tuple(c_nodes)
                if fp not in A_fps:
                    A.append(combined)
                    A_fps.add(fp)
                    
        # Sort purely so the standard Yen's branch builds off excellent hub candidates too
        A.sort(key=lambda p: self._path_cost(p, pidx, transfer_penalty, src))
        
        B     = []
        uid   = 0

        for k in range(1, K):
            if k - 1 >= len(A): break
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

                spur = self._dijkstra(graph, spur_node, dst, pidx, transfer_penalty,
                                 blocked_nodes=blocked_n, blocked_edges=blocked_e,
                                 max_depth=MAX_SPUR_DEPTH)
                if spur:
                    candidate = root_edges + spur
                    fp = tuple(self._path_nodes(candidate, src))
                    if fp not in A_fps:
                        uid += 1
                        heapq.heappush(B, (self._path_cost(candidate, pidx, transfer_penalty, src), uid, candidate))

            if not B: break

            while B:
                _, _, cand = heapq.heappop(B)
                fp = tuple(self._path_nodes(cand, src))
                if fp not in A_fps:
                    A.append(cand)
                    A_fps.add(fp)
                    break

            if len(A) >= K: break

        return sorted(
            [(self._path_cost(p, pidx, transfer_penalty, src), p) for p in A],
            key=lambda x: x[0],
        )