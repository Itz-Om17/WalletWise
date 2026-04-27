import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, Zap, Plane, Train, Bus, Settings, LogOut, User, ArrowLeft, Layers, Eye, Sparkles, ChevronDown } from 'lucide-react';
import Autocomplete from '../components/Autocomplete';
import RouteCard from '../components/RouteCard';
import RouteMap from '../components/RouteMap';
import ItineraryPanel from '../components/ItineraryPanel';
import { buildLinesForRoute } from '../utils/routeGeometry';
import { getRoutesPersonas, getRoutesDistinct, getUserRecommendation } from '../api';
import { useNavigate } from 'react-router-dom';

// ── Persona color schemes (consistent regardless of src/dst) ──
const PERSONA_COLORS = {
  budget:   { primary: '#10b981', dark: '#059669', light: '#d1fae5', name: 'Budget',   icon: '💰' },
  fastest:  { primary: '#f59e0b', dark: '#d97706', light: '#fef3c7', name: 'Fastest',  icon: '⚡' },
  balanced: { primary: '#6366f1', dark: '#4f46e5', light: '#e0e7ff', name: 'Balanced', icon: '⚖️' },
};

const BADGES = [
  { label: "Budget", icon: "💰", class: "bg-green-100 text-green-800 border-green-200" },
  { label: "Fastest", icon: "⚡", class: "bg-blue-100 text-blue-800 border-blue-200" },
  { label: "Balanced", icon: "⚖️", class: "bg-purple-100 text-purple-800 border-purple-200" },
  { label: "Route 1", icon: "🥇", class: "bg-amber-100 text-amber-800 border-amber-200" },
  { label: "Route 2", icon: "🥈", class: "bg-slate-100 text-slate-800 border-slate-200" },
  { label: "Route 3", icon: "🥉", class: "bg-orange-100 text-orange-800 border-orange-200" },
];

export default function Planner() {
  const navigate = useNavigate();
  const [src, setSrc] = useState({ code: '', label: '' });
  const [dst, setDst] = useState({ code: '', label: '' });
  const [compareMode, setCompareMode] = useState('personas');
  const [penalty, setPenalty] = useState(35);
  
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [timeTaken, setTimeTaken] = useState(0);

  const [profileOpen, setProfileOpen] = useState(false);
  const userEmail = localStorage.getItem('walletwise_email') || 'User';
  const [recommendation, setRecommendation] = useState(null);
  const [insightExpanded, setInsightExpanded] = useState(false);

  // Map view state
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState(null); // 'budget' | 'fastest' | 'balanced' | index
  const [compareAll, setCompareAll] = useState(false);
  
  // Itinerary interaction state
  const [itineraryOpen, setItineraryOpen] = useState(false);
  const [activeItineraryPersona, setActiveItineraryPersona] = useState(null);

  // Geometry Cache for snappy map transitions
  const [geometryCache, setGeometryCache] = useState({});
  const [isPreFetching, setIsPreFetching] = useState(false);

  React.useEffect(() => {
    getUserRecommendation().then(res => setRecommendation(res)).catch(() => {});
  }, []);

  const handleSearch = async () => {
    if (!src.code || !dst.code) {
      alert("Please select both origin and destination from the suggestions");
      return;
    }
    setLoading(true);
    setResults(null);
    setMapOpen(false);
    setSelectedPersona(null);
    setCompareAll(false);
    setItineraryOpen(false);
    setActiveItineraryPersona(null);
    setGeometryCache({}); // Clear cache on new search

    
    const start = performance.now();
    try {
      let data = [];
      if (compareMode === 'personas') {
        data = await getRoutesPersonas(src.code, dst.code, penalty);
      } else {
        data = await getRoutesDistinct(src.code, dst.code, penalty);
      }
      setResults(data);
    } catch(e) {
      console.error(e);
      alert("Error fetching routes.");
    }
    setTimeTaken((performance.now() - start) / 1000);
    setLoading(false);
  };

  const fetchAndCacheGeometries = async (allRoutes, priority) => {
    if (isPreFetching) return;
    setIsPreFetching(true);

    // 1. Fetch priority persona first
    const priRoute = allRoutes.find(r => r.persona === priority);
    if (priRoute && !geometryCache[priority]) {
      const g = await buildLinesForRoute(priRoute, PERSONA_COLORS[priority]?.primary);
      setGeometryCache(prev => ({ ...prev, [priority]: g }));
    }

    // 2. Fetch others in background
    for (const rt of allRoutes) {
      if (rt.persona === priority || geometryCache[rt.persona]) continue;
      // non-blocking
      buildLinesForRoute(rt, PERSONA_COLORS[rt.persona]?.primary).then(g => {
        setGeometryCache(prev => ({ ...prev, [rt.persona]: g }));
      });
    }
    setIsPreFetching(false);
  };

  const handleViewOnMap = (route, index) => {
    const persona = route.persona || ['budget', 'fastest', 'balanced'][index] || 'balanced';
    setSelectedPersona(persona);
    setMapOpen(true);
    setCompareAll(false);
    fetchAndCacheGeometries(results, persona);
  };

  const handleCloseMap = () => {
    setMapOpen(false);
    setSelectedPersona(null);
    setCompareAll(false);
    setGeometryCache({}); // Clear cache to save memory
  };


  const handleCompareAll = () => {
    setCompareAll(!compareAll);
    if (!compareAll) {
      setItineraryOpen(false); // Default hide itinerary when entering compare mode
      setActiveItineraryPersona(null);
    }
  };

  const handleSwap = () => {
    const temp = { ...src };
    setSrc({ ...dst });
    setDst(temp);
  };

  const handleRouteClick = (persona) => {
    if (activeItineraryPersona === persona && itineraryOpen) {
      setItineraryOpen(false);
      setActiveItineraryPersona(null);
    } else {
      setActiveItineraryPersona(persona);
      setItineraryOpen(true);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('walletwise_token');
    localStorage.removeItem('walletwise_email');
    navigate('/login');
  };

  // Get the currently selected route
  const getSelectedRoute = () => {
    if (!results) return null;
    if (compareMode === 'personas') {
      return results.find(r => r.persona === selectedPersona);
    }
    return results[0];
  };

  // Get badge info for a route
  const getBadge = (route, index) => {
    if (compareMode === 'personas') {
      const b = BADGES.find(x => x.label.toLowerCase() === route.persona) || BADGES[2];
      return { label: b.label, icon: b.icon, class: b.class };
    }
    const b = BADGES[index + 3] || BADGES[4];
    return { label: b.label, icon: b.icon, class: b.class };
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="w-full max-w-[1600px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-dark font-extrabold text-xl tracking-tight">
            <Map size={24} className="text-brand-light" /> WalletWise
          </div>
          <div className="relative">
            <button 
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-full font-medium transition-colors text-sm"
            >
              <User size={16} /> Profile
            </button>
            <AnimatePresence>
              {profileOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden z-50"
                >
                  <div className="px-4 py-3 border-b border-slate-50 bg-slate-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Account</p>
                    <p className="text-sm font-bold text-slate-800 truncate leading-tight mt-0.5">{userEmail}</p>
                  </div>
                  <button 
                    onClick={() => navigate('/profile')}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 transition-colors"
                  >
                    <Settings size={16} /> Manage Profile
                  </button>
                  <button 
                    onClick={handleSignOut}
                    className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"
                  >
                    <LogOut size={16} /> Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 p-4 lg:py-8 lg:px-10">
        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Sidebar / Input Area */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden flex flex-col h-[calc(100vh-8rem)] sticky top-24">
              
              {/* Header Panel */}
              <div className="bg-gradient-to-br from-brand-dark to-brand-light p-6 text-white relative flex-shrink-0">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <h2 className="text-2xl font-extrabold tracking-tight mb-1 flex items-center gap-2">
                  <Map size={24} /> Route Engine 
                </h2>
                <p className="text-indigo-100 text-sm font-medium">Multi-modal intelligent routing</p>
              </div>

              {/* Scrollable Form Body */}
              <div className="p-4 flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-4">
                <div className="flex flex-col gap-10 relative">
                  <Autocomplete 
                    label="From" 
                    placeholder="e.g. Ambernath, CSMT, Delhi" 
                    value={src.code} 
                    initialLabel={src.label}
                    onChange={(code, label) => setSrc({ code, label })} 
                  />
                  
                  {/* Center-Aligned Swap Button with better spacing */}
                  <div className="absolute left-1/2 top-[calc(50%+10px)] -translate-x-1/2 -translate-y-1/2 z-20">
                    <button
                      onClick={handleSwap}
                      className="bg-white border border-slate-200 p-2 rounded-full shadow-md text-slate-400 hover:text-brand-dark hover:border-brand-light transition-all hover:scale-110 active:scale-95 flex flex-col items-center justify-center leading-none"
                      title="Swap Source and Destination"
                    >
                      <ArrowLeft className="rotate-90 origin-center" size={14} />
                      <ArrowLeft className="-rotate-90 origin-center -mt-1.5" size={14} />
                    </button>
                  </div>

                  <Autocomplete 
                    label="To" 
                    placeholder="e.g. Kankavali, NDLS" 
                    value={dst.code} 
                    initialLabel={dst.label}
                    onChange={(code, label) => setDst({ code, label })} 
                  />
                </div>

                <div className="border-t border-slate-100"></div>
                
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2.5 p-2.5 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-brand-light has-[:checked]:bg-indigo-50">
                    <input type="radio" className="w-4 h-4 text-brand-dark" name="mode" checked={compareMode==='personas'} onChange={() => setCompareMode('personas')} />
                    <span className="text-sm font-semibold text-slate-700">Budget / Fastest / Balanced</span>
                  </label>
                  <label className="flex items-center gap-2.5 p-2.5 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors has-[:checked]:border-brand-light has-[:checked]:bg-indigo-50">
                    <input type="radio" className="w-4 h-4 text-brand-dark" name="mode" checked={compareMode==='distinct'} onChange={() => setCompareMode('distinct')} />
                    <span className="text-sm font-semibold text-slate-700">Top-3 distinct routes</span>
                  </label>
                </div>

                <div className="mt-1">
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-sm font-semibold text-slate-700">Transfer penalty</label>
                    <span className="text-xs font-bold text-brand-light bg-indigo-50 px-2 py-0.5 rounded-md">{penalty} min</span>
                  </div>
                  <input type="range" min="0" max="120" step="5" value={penalty} onChange={(e) => setPenalty(Number(e.target.value))} className="w-full accent-brand-light h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer" />
                </div>
              </div>

              {/* Pinned Bottom Button */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex-shrink-0">
                <button 
                  onClick={handleSearch}
                  disabled={loading}
                  className="w-full bg-brand-dark hover:bg-brand-light text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-brand-dark/20 flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {loading ? <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full"/> : <Search size={20} />}
                  {loading ? 'Crunching Routes...' : 'Find Routes'}
                </button>
              </div>

            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {!results && !loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex items-center justify-center bg-white border border-dashed border-slate-300 rounded-3xl p-10 text-center min-h-[500px]">
                  <div className="max-w-md">
                    <div className="text-6xl mb-4 opacity-80">🗺️</div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Ready to plan your journey</h3>
                    <p className="text-slate-500 mb-6">Type your origin and destination. We search trains, buses, and flights automatically.</p>
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-sm text-slate-600 font-medium">
                      <span className="font-bold text-slate-800">Pro Tip: </span> 
                      Searches like 'Ambernath → Kankavali Bus Stand' will route via Mumbai bus nodes automatically.
                    </div>
                  </div>
                </motion.div>
              )}

              {results && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
                  
                  {/* Time badge */}
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5"><Zap size={14}/> Found in {timeTaken.toFixed(2)}s</span>
                  </div>

                  {/* ── MAP SECTION (slides in from top) ── */}
                  <AnimatePresence>
                    {mapOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
                          {/* Map toolbar */}
                          <div className="flex items-center justify-between px-5 py-3 bg-gradient-to-r from-slate-800 to-slate-700 text-white">
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={handleCloseMap}
                                className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors"
                              >
                                <ArrowLeft size={14} /> Close Map
                              </button>
                              <div className="h-5 w-px bg-white/20"></div>
                              
                              {/* Persona selector pills */}
                              <div className="flex items-center gap-1.5">
                                {results.map((r, i) => {
                                  const persona = r.persona || ['budget', 'fastest', 'balanced'][i];
                                  const pc = PERSONA_COLORS[persona] || PERSONA_COLORS.balanced;
                                  const isActive = selectedPersona === persona;
                                  return (
                                    <button
                                      key={i}
                                      onClick={() => { 
                                        setSelectedPersona(persona); 
                                        setCompareAll(false); 
                                        setItineraryOpen(false);
                                        setActiveItineraryPersona(null);
                                      }}
                                      className="px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                                      style={{
                                        background: isActive ? pc.primary : 'rgba(255,255,255,0.1)',
                                        color: 'white',
                                        border: isActive ? '2px solid white' : '2px solid transparent',
                                        transform: isActive ? 'scale(1.05)' : 'scale(1)',
                                      }}
                                    >
                                      {pc.icon} {pc.name}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Compare all toggle */}
                            <button
                              onClick={handleCompareAll}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                compareAll 
                                  ? 'bg-white text-slate-800 shadow-md' 
                                  : 'bg-white/10 hover:bg-white/20 text-white'
                              }`}
                            >
                              <Layers size={14} /> Compare All
                            </button>
                          </div>

                          {/* Map & Itinerary Container */}
                          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
                             {/* Map render (Left/Main) */}
                             <div className={!itineraryOpen ? "lg:col-span-12 flex-1" : "lg:col-span-8 border-r border-slate-100"}>
                               <div className="h-full" style={{ minHeight: '500px' }}>
                                 <RouteMap 
                                   processedLines={compareAll 
                                     ? Object.values(geometryCache).flatMap(g => g.lines) 
                                     : (geometryCache[selectedPersona]?.lines || [])}
                                   waypoints={compareAll 
                                     ? Object.values(geometryCache).flatMap(g => g.wps) 
                                     : (geometryCache[selectedPersona]?.wps || [])}
                                   loading={compareAll 
                                     ? Object.keys(geometryCache).length === 0 
                                     : !geometryCache[selectedPersona]}
                                   compareMode={compareAll}
                                   route={getSelectedRoute()}
                                   routes={results}
                                   label={PERSONA_COLORS[selectedPersona]?.name}
                                   badgeIcon={PERSONA_COLORS[selectedPersona]?.icon}
                                   personaColor={PERSONA_COLORS[selectedPersona]?.primary}
                                   personaColors={PERSONA_COLORS}
                                   onRouteClick={handleRouteClick}
                                 />
                               </div>
                             </div>

                             {/* Itinerary Side Panel (Right) */}
                             {itineraryOpen && (
                               <div className="lg:col-span-4 h-[500px]">
                                 <ItineraryPanel 
                                   route={results.find(r => r.persona === activeItineraryPersona) || getSelectedRoute()}
                                   personaColor={PERSONA_COLORS[activeItineraryPersona]?.primary}
                                   personaName={PERSONA_COLORS[activeItineraryPersona]?.name}
                                   personaIcon={PERSONA_COLORS[activeItineraryPersona]?.icon}
                                   onClose={() => { setItineraryOpen(false); setActiveItineraryPersona(null); }}
                                 />
                               </div>
                             )}
                           </div>
                         </div>
                       </motion.div>
                    )}
                  </AnimatePresence>

                  {/* ── ROUTE CARDS (slide down when map opens) ── */}
                  <motion.div 
                    layout
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    {results.map((r, i) => {
                      const badge = getBadge(r, i);
                      const persona = r.persona || ['budget', 'fastest', 'balanced'][i];
                      const pc = PERSONA_COLORS[persona];
                      const isSelected = mapOpen && selectedPersona === persona;
                      
                      const isRecommended = recommendation && recommendation.recommended_persona && persona === recommendation.recommended_persona.toLowerCase();

                      return (
                        <div key={i} className="flex flex-col gap-3">
                          {isRecommended && (
                            <div 
                              onClick={() => setInsightExpanded(!insightExpanded)}
                              className="flex flex-col cursor-pointer bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-3 shadow-sm hover:shadow-md transition-all"
                            >
                              <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
                                <Sparkles size={16} className="text-amber-500" />
                                WalletWise Recommended
                                <ChevronDown size={16} className={`ml-auto transition-transform ${insightExpanded ? 'rotate-180' : ''}`} />
                              </div>
                              <AnimatePresence>
                                {insightExpanded && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                    animate={{ height: 'auto', opacity: 1, marginTop: 8 }}
                                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                    className="overflow-hidden text-xs text-indigo-900 font-medium leading-relaxed border-t border-indigo-200/50 pt-2"
                                  >
                                    {recommendation.reason}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          )}
                          <motion.div
                            layout
                            style={{
                              borderColor: isSelected ? pc?.primary : undefined,
                              boxShadow: isSelected ? `0 0 0 2px ${pc?.primary}40, 0 4px 20px ${pc?.primary}20` : undefined,
                            }}
                            className={`rounded-2xl transition-all duration-300 h-full ${isSelected ? 'ring-2 ring-opacity-40' : ''} ${isRecommended && !isSelected ? 'ring-2 ring-indigo-300 shadow-lg shadow-indigo-100' : ''}`}
                          >
                            <RouteCard 
                              route={r} 
                              label={badge.label}
                              badgeClass={badge.class}
                              badgeIcon={badge.icon}
                              isBest={i === 0}
                              onSelectRoute={() => handleViewOnMap(r, i)}
                            />
                          </motion.div>
                        </div>
                      );
                    })}
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
}
