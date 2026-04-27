import STATION_COORDS from '../data/stationCoords';

const MODE_LINE_WEIGHT = { train: 7, bus: 7, cab: 8, flight: 5 };
const MODE_DASH = { cab: '12, 10', flight: '6, 12' };

export function resolveCoords(stationName, isCode = false) {
  if (!stationName) return null;
  if (STATION_COORDS[stationName]) return STATION_COORDS[stationName];
  const upper = String(stationName).toUpperCase();
  for (const [key, val] of Object.entries(STATION_COORDS)) {
    if (key.toUpperCase() === upper) return val;
  }
  
  if (isCode || upper.length <= 4) return null;

  for (const [key, val] of Object.entries(STATION_COORDS)) {
    if (upper.includes(key.toUpperCase()) || key.toUpperCase().includes(upper)) {
      return val;
    }
  }
  return null;
}

async function fetchRoadRoute(fromCoords, toCoords) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${fromCoords[1]},${fromCoords[0]};${toCoords[1]},${toCoords[0]}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.routes && data.routes.length > 0) {
      return data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
    }
  } catch (e) {
    console.warn('OSRM routing failed fallback to straight line:', e);
  }
  return null;
}

export async function buildLinesForRoute(rt, overrideColor) {
  const lines = [];
  const wps = [];
  if (!rt || !rt.segments) return { lines, wps };

  for (const seg of rt.segments) {
    const fromCoords = resolveCoords(seg.board_station) || resolveCoords(seg.board_code, true);
    const toCoords = resolveCoords(seg.alight_station) || resolveCoords(seg.alight_code, true);
    if (!fromCoords || !toCoords) continue;

    if (wps.length === 0 || wps[wps.length - 1].name !== seg.board_station) {
      wps.push({ name: seg.board_station, coords: fromCoords, mode: seg.mode, isTransfer: wps.length > 0 });
    }

    const color = overrideColor || '#64748b';

    if (seg.mode === 'cab' || seg.mode === 'bus') {
      let roadPoints = null;
      if (seg.mode === 'bus' && seg.stops && seg.stops.length > 0) {
        const allPoints = [fromCoords];
        for (const stop of seg.stops) {
          const sc = resolveCoords(stop.name) || resolveCoords(stop.code, true);
          if (sc) allPoints.push(sc);
        }
        allPoints.push(toCoords);
        const fullRoadPath = [];
        for (let i = 0; i < allPoints.length - 1; i++) {
          const segRoute = await fetchRoadRoute(allPoints[i], allPoints[i + 1]);
          if (segRoute) {
            fullRoadPath.push(...(i > 0 ? segRoute.slice(1) : segRoute));
          } else {
            fullRoadPath.push(allPoints[i], allPoints[i+1]);
          }
        }
        roadPoints = fullRoadPath.length > 0 ? fullRoadPath : null;
      } else {
        roadPoints = await fetchRoadRoute(fromCoords, toCoords);
      }
      lines.push({
        positions: roadPoints || [fromCoords, toCoords],
        color,
        weight: overrideColor ? 6 : (MODE_LINE_WEIGHT[seg.mode] || 7),
        dash: MODE_DASH[seg.mode] || null,
        mode: seg.mode,
        service: `${seg.service_no} — ${seg.service_name}`,
        price: seg.price,
        isRealRoute: !!roadPoints,
        persona: rt.persona,
      });
    } else if (seg.mode === 'train') {
      const trainPoints = [fromCoords];
      if (seg.stops && seg.stops.length > 0) {
        for (const stop of seg.stops) {
          const sc = resolveCoords(stop.name) || resolveCoords(stop.code, true);
          if (sc) trainPoints.push(sc);
        }
      }
      trainPoints.push(toCoords);
      lines.push({
        positions: trainPoints,
        color,
        weight: overrideColor ? 6 : MODE_LINE_WEIGHT.train,
        dash: null,
        mode: 'train',
        service: `${seg.service_no} — ${seg.service_name}`,
        price: seg.price,
        isRealRoute: trainPoints.length > 2,
        persona: rt.persona,
      });
    } else {
      lines.push({
        positions: [fromCoords, toCoords],
        color,
        weight: overrideColor ? 5 : (MODE_LINE_WEIGHT.flight || 5),
        dash: MODE_DASH.flight,
        mode: seg.mode,
        service: `${seg.service_no} — ${seg.service_name}`,
        price: seg.price,
        isRealRoute: false,
        persona: rt.persona,
      });
    }
    wps.push({ name: seg.alight_station, coords: toCoords, mode: seg.mode, isTransfer: false, persona: rt.persona });
  }
  return { lines, wps };
}
