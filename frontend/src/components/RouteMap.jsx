import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icons (Leaflet + bundler issue)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const MODE_EMOJI = { train: '🚂', bus: '🚌', cab: '🚕', flight: '✈️' };
const MODE_LINE_COLORS = { train: '#3b82f6', bus: '#22c55e', cab: '#a855f7', flight: '#f97316' };
const MODE_DASH = { cab: '12, 10', flight: '6, 12' };

// Helpers for icons
function createCircleIcon(color, size = 14) {
  return L.divIcon({
    className: '',
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.4);"></div>`,
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
  });
}

function createEndpointIcon(color, name, sublabel) {
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:2px;">
      <div style="display:flex;align-items:center;gap:6px;background:${color};color:white;font-size:11px;font-weight:900;padding:6px 14px 6px 10px;border-radius:22px;box-shadow:0 4px 14px rgba(0,0,0,0.35);white-space:nowrap;letter-spacing:0.3px;border:2.5px solid white;">
        <div style="width:10px;height:10px;border-radius:50%;background:white;flex-shrink:0;"></div>
        ${name}
      </div>
      <div style="font-size:9px;font-weight:800;color:${color};background:white;padding:2px 8px;border-radius:10px;box-shadow:0 1px 4px rgba(0,0,0,0.15);margin-left:8px;letter-spacing:0.5px;text-transform:uppercase;">${sublabel}</div>
    </div>`,
    iconSize: [180, 48],
    iconAnchor: [10, 24],
  });
}

function createTransferIcon(color, name) {
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
      <div style="display:flex;align-items:center;gap:4px;background:#f97316;color:white;font-size:10px;font-weight:800;padding:4px 10px;border-radius:16px;box-shadow:0 3px 10px rgba(249,115,22,0.4);white-space:nowrap;border:2px solid white;">
        🔄 ${name}
      </div>
    </div>`,
    iconSize: [180, 30],
    iconAnchor: [90, 15],
  });
}

function createModeIcon(mode, color) {
  const emoji = MODE_EMOJI[mode] || '📍';
  return L.divIcon({
    className: '',
    html: `<div style="width:36px;height:36px;border-radius:50%;background:white;border:3px solid ${color};box-shadow:0 3px 12px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;font-size:18px;">${emoji}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

function getMidpoint(positions) {
  if (!positions || positions.length === 0) return null;
  const mid = Math.floor(positions.length / 2);
  return positions[mid];
}

function FitBounds({ bounds }) {
  const map = useMap();
  useEffect(() => {
    if (bounds && bounds.length > 0) {
      map.fitBounds(bounds, { padding: [30, 30] });
    }
  }, [bounds, map]);
  return null;
}

export default function RouteMap({ 
  processedLines = [], 
  waypoints = [], 
  loading = false, 
  compareMode = false, 
  personaColors = {}, 
  label, 
  badgeIcon, 
  personaColor, 
  route, 
  routes,
  onRouteClick 
}) {

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full mx-auto mb-4"></div>
          <p className="text-sm font-bold text-indigo-600">Building route geometry...</p>
          <p className="text-xs text-slate-400 mt-1">Fetching real road paths from OSRM</p>
        </div>
      </div>
    );
  }

  if (waypoints.length < 2) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-50 p-8 text-center">
        <div>
          <div className="text-4xl mb-3">🗺️</div>
          <p className="text-slate-500 font-semibold text-sm">Station coordinates not available for this route.</p>
          <p className="text-slate-400 text-xs mt-1">We're expanding our coverage try a Mumbai suburban route!</p>
        </div>
      </div>
    );
  }

  const allLineCoords = processedLines.flatMap(pl => pl.positions);
  const boundsCoords = [...waypoints.map(w => w.coords), ...allLineCoords];
  const srcWaypoint = waypoints[0];
  const dstWaypoint = waypoints[waypoints.length - 1];
  const activeModes = [...new Set(processedLines.map(pl => pl.mode))];

  return (
    <div className="h-full w-full relative">
      <div className="absolute top-3 right-3 z-[1000] bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 px-3 py-2.5">
        {compareMode ? (
          <>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Personas</p>
            <div className="flex flex-col gap-1">
              {routes?.map((rt, i) => {
                const persona = rt.persona || 'balanced';
                const pc = personaColors?.[persona] || {};
                return (
                  <div key={i} className="flex items-center gap-2">
                    <div style={{ width: 20, height: 4, background: pc.primary || '#64748b', borderRadius: 2 }}></div>
                    <span className="text-[10px] font-bold text-slate-600">{pc.icon} {pc.name} ₹{rt.price_inr?.toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Route Legend</p>
            <div className="flex flex-col gap-1">
              {activeModes.map((mode) => (
                <div key={mode} className="flex items-center gap-2">
                  <div style={{ width: 20, height: 0, borderTop: `3px ${MODE_DASH[mode] ? 'dashed' : 'solid'} ${personaColor || MODE_LINE_COLORS[mode]}` }}></div>
                  <span className="text-[10px] font-bold text-slate-600 capitalize">{MODE_EMOJI[mode]} {mode}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {!compareMode && label && (
        <div className="absolute top-3 left-3 z-[1000] bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-slate-200 px-3 py-2">
          <p className="text-xs font-extrabold text-slate-800">{badgeIcon} {label} Route</p>
          <p className="text-[10px] font-bold" style={{ color: personaColor || '#6366f1' }}>
            ₹{route?.price_inr?.toLocaleString()} • {Math.floor((route?.time_min || 0) / 60)}h {Math.floor((route?.time_min || 0) % 60)}m
          </p>
        </div>
      )}

      <MapContainer center={[19.0, 73.5]} zoom={8} style={{ width: '100%', height: '100%' }} scrollWheelZoom={true} zoomControl={true} attributionControl={false}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <FitBounds bounds={boundsCoords} />
        {processedLines.map((pl, i) => (
          <React.Fragment key={`${pl.persona}-${pl.mode}-${pl.service}-${i}`}>
            <Polyline positions={pl.positions} pathOptions={{ color: '#1e293b', weight: pl.weight + 4, opacity: 0.15, dashArray: pl.dash || undefined, lineCap: 'round', lineJoin: 'round' }} />
            <Polyline 
              positions={pl.positions} 
              pathOptions={{ color: pl.color, weight: pl.weight, opacity: 0.9, dashArray: pl.dash || undefined, lineCap: 'round', lineJoin: 'round' }}
              eventHandlers={{ click: () => onRouteClick?.(pl.persona || 'balanced') }}
            >
              <Popup>
                <div style={{ fontFamily: 'system-ui', minWidth: 140 }}>
                  <div style={{ fontWeight: 800, fontSize: 12, marginBottom: 2 }}>{pl.service}</div>
                  <div style={{ fontSize: 11, color: '#64748b' }}>Mode: <span style={{ color: pl.color, fontWeight: 700 }}>{pl.mode}</span> • ₹{pl.price?.toLocaleString()}</div>
                  {pl.persona && <div style={{ fontSize: 9, color: pl.color, fontWeight: 700, marginTop: 3 }}>Persona: {pl.persona}</div>}
                </div>
              </Popup>
            </Polyline>
          </React.Fragment>
        ))}
        <Marker position={srcWaypoint.coords} icon={createEndpointIcon('#16a34a', srcWaypoint.name, '📍 Origin')}>
          <Popup><span style={{ fontWeight: 800, fontSize: 12 }}>{srcWaypoint.name}</span><br/><span style={{ fontSize: 10, color: '#16a34a' }}>Starting Point</span></Popup>
        </Marker>
        <Marker position={dstWaypoint.coords} icon={createEndpointIcon('#dc2626', dstWaypoint.name, '🏁 Destination')}>
          <Popup><span style={{ fontWeight: 800, fontSize: 12 }}>{dstWaypoint.name}</span><br/><span style={{ fontSize: 10, color: '#dc2626' }}>Final Destination</span></Popup>
        </Marker>
        {waypoints.slice(1, -1).map((wp, i) => (
          <Marker key={`wp-${wp.persona}-${wp.name}-${i}`} position={wp.coords} icon={wp.isTransfer ? createTransferIcon(MODE_LINE_COLORS[wp.mode] || '#64748b', wp.name) : createCircleIcon(MODE_LINE_COLORS[wp.mode] || '#64748b', 16)}>
            <Popup><div style={{ fontFamily: 'system-ui' }}><span style={{ fontWeight: 800, fontSize: 12 }}>{wp.name}</span>{wp.isTransfer && <><br/><span style={{ fontSize: 10, color: '#f97316', fontWeight: 700 }}>🔄 Transfer Point</span></>}</div></Popup>
          </Marker>
        ))}
        {processedLines.map((pl, i) => {
          const mid = getMidpoint(pl.positions);
          if (!mid) return null;
          return (
            <Marker 
              key={`mode-${pl.persona}-${pl.mode}-${i}`} 
              position={mid} 
              icon={createModeIcon(pl.mode, pl.color)}
              eventHandlers={{ click: () => onRouteClick?.(pl.persona || 'balanced') }}
            >
              <Popup>
                <div style={{ fontFamily: 'system-ui', textAlign: 'center' }}>
                  <div style={{ fontSize: 22 }}>{MODE_EMOJI[pl.mode]}</div>
                  <div style={{ fontWeight: 800, fontSize: 11, marginTop: 2 }}>{pl.mode.toUpperCase()}</div>
                  <div style={{ fontSize: 10, color: '#64748b' }}>{pl.service}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: pl.color, marginTop: 2 }}>₹{pl.price?.toLocaleString()}</div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
