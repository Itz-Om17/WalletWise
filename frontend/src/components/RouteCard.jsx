import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Train, Plane, Bus, Car, ChevronDown, ChevronUp, Bot, ThumbsDown, CheckCircle, Ticket, Clock, Zap, MapPin, Heart } from 'lucide-react';
import clsx from 'clsx';
import { getExplanation, submitFeedback, savePreferredRoute } from '../api';

const ICONS = { train: Train, flight: Plane, bus: Bus, cab: Car };
const MODE_COLORS = {
  train: 'bg-blue-100 text-blue-800',
  bus: 'bg-green-100 text-green-800',
  flight: 'bg-orange-100 text-orange-800',
  cab: 'bg-purple-100 text-purple-800'
};

const cx = (...classes) => classes.filter(Boolean).join(' ');

export default function RouteCard({ route, label, badgeClass, badgeIcon, isBest, onSelectRoute }) {
  const [expanded, setExpanded] = useState(false);
  const [aiExp, setAiExp] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [isPreferred, setIsPreferred] = useState(false);
  const [preferring, setPreferring] = useState(false);

  const fetchExplanation = async () => {
    if (!aiExp && !loadingAi) {
      setLoadingAi(true);
      try {
        const exp = await getExplanation(route, label);
        setAiExp(exp);
      } catch(e) {
        setAiExp("Failed to load explanation.");
      }
      setLoadingAi(false);
    }
    setExpanded(!expanded);
  };

  const handleFeedback = async () => {
    if (!feedback) return;
    try {
      await submitFeedback(route.persona || "balanced", feedback);
      setFeedbackSent(true);
    } catch(e) {
    }
  };
  const handlePrefer = async (e) => {
    e.stopPropagation();
    if (isPreferred || preferring) return;
    setPreferring(true);
    try {
      await savePreferredRoute(route.persona || "balanced", route);
      setIsPreferred(true);
    } catch(e) {
      alert("Failed to save preference.");
    }
    setPreferring(false);
  };

  if (!route) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center text-red-600 font-semibold shadow-sm">
        No route found for this option
      </div>
    );
  }

  const parseTime = (mins) => {
    if (!mins) return "—";
    const h = Math.floor(mins / 60);
    const m = Math.floor(mins % 60);
    return h ? `${h}h ${m < 10 ? '0':''}${m}m` : `${m}m`;
  };

  const mainModes = route.modes.map((m, i) => {
    const Icon = ICONS[m] || MapPin;
    return (
      <span key={i} className={cx("inline-flex flex-row items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold mr-1", MODE_COLORS[m])}>
        <Icon size={12} /> {m}
      </span>
    );
  });

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className={cx(
        "bg-white rounded-2xl border overflow-hidden transition duration-300 hover:shadow-xl",
        isBest ? "border-brand-light shadow-lg ring-2 ring-brand-light ring-opacity-20 flex-grow" : "border-slate-200 shadow-md"
      )}
    >
      <div className="p-5 cursor-pointer group" onClick={fetchExplanation}>
        {/* Header Info */}
        <div className="flex justify-between items-start mb-3 gap-4">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider mb-3 bg-slate-100 text-slate-600 shadow-sm border border-slate-200">
              <span>{badgeIcon}</span> {label}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{route.src}</span> 
              <span className="text-slate-300 font-normal flex-shrink-0">→</span> 
              <span>{route.dst}</span>
            </h3>
            <div className="text-sm text-slate-500 font-bold mt-1">
              {route.changes === 0 ? "Direct Transit" : `${route.changes} change${route.changes > 1 ? 's': ''}`}
            </div>
          </div>
          <div className="text-right flex-shrink-0 flex justify-end items-start">
            <div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tighter">₹{route.price_inr.toLocaleString()}</div>
              <div className="text-sm font-bold text-indigo-600 bg-indigo-50 inline-block px-2 py-0.5 rounded-md mt-1">{parseTime(route.time_min)}</div>
            </div>
          </div>
        </div>

        <div className="mb-4">{mainModes}</div>

        {route.junctions && route.junctions.length > 0 && (
           <div className="mb-4">
             {route.junctions.map((j, i) => (
               <span key={i} className="inline-block bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider mr-1.5 mb-1.5 shadow-sm">
                 via {j}
               </span>
             ))}
           </div>
        )}

        {/* --- AI PANEL INJECTED AT TOP --- */}
        <AnimatePresence>
          {expanded ? (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-5"
            >
              <div className="p-5 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border-2 border-indigo-100 shadow-sm relative block cursor-default" onClick={(e) => e.stopPropagation()}>
                <div className="absolute -top-2 -right-2 p-3 opacity-10 pointer-events-none">
                  <Bot size={80} />
                </div>
                
                {loadingAi ? (
                  <div className="animate-pulse flex items-center gap-2 text-indigo-600 font-bold"><Zap className="animate-bounce" size={18} /> Processing route intelligence...</div>
                ) : (
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2.5">
                      <h4 className="font-extrabold flex items-center gap-2 text-indigo-900 whitespace-nowrap">
                        <Bot size={20} className="text-indigo-600"/> Copilot Insights
                      </h4>
                      <div 
                        className="text-indigo-400 hover:text-indigo-700 transition-colors cursor-pointer p-1 rounded-full hover:bg-indigo-100/50"
                        onClick={(e) => { e.stopPropagation(); fetchExplanation(); }}
                      >
                        <ChevronUp size={22} strokeWidth={3} />
                      </div>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed font-semibold whitespace-pre-line">{aiExp}</p>

                    <div className="mt-5 pt-4 border-t border-indigo-200/60 flex flex-col gap-2.5">
                      {!feedbackSent ? (
                        <div>
                          <p className="text-[10px] font-extrabold text-indigo-900/60 uppercase tracking-widest mb-2.5">Teach the model</p>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={feedback}
                              onChange={e => setFeedback(e.target.value)}
                              placeholder="Why didn't you like this?" 
                              className="flex-1 bg-white/70 focus:bg-white border-2 focus:border-indigo-400 border-indigo-100/50 rounded-xl text-xs px-3 py-2.5 shadow-sm focus:outline-none transition-all font-medium"
                            />
                            <button 
                              onClick={handleFeedback}
                              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-bold text-xs"
                            >
                              <ThumbsDown size={14} /> Send
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-emerald-700 text-xs font-bold flex items-center gap-2 bg-emerald-100/60 p-3 rounded-xl border border-emerald-200 shadow-sm">
                          <CheckCircle size={18} /> Parameter weights tuned successfully.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="mb-5 flex items-center gap-2 flex-wrap">
              <div className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-100/50 px-3 py-1.5 rounded-xl text-xs font-extrabold text-indigo-600 transition-colors group-hover:bg-indigo-100/80 shadow-sm">
                <Bot size={14} className="mr-0.5" /> View AI Reasoning <ChevronDown size={14} className="ml-0.5 opacity-80" strokeWidth={3} />
              </div>
              {onSelectRoute && (
                <div 
                  className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-100/50 px-3 py-1.5 rounded-xl text-xs font-extrabold text-emerald-600 transition-colors hover:bg-emerald-100/80 shadow-sm cursor-pointer"
                  onClick={(e) => { e.stopPropagation(); onSelectRoute(route); }}
                >
                  <MapPin size={14} className="mr-0.5" /> View on Map
                </div>
              )}
              <button 
                className={cx(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all shadow-sm border",
                  isPreferred 
                    ? "bg-rose-100 border-rose-200 text-rose-600 cursor-default" 
                    : "bg-white border-slate-200 text-slate-500 hover:text-rose-500 hover:border-rose-200 hover:bg-rose-50"
                )}
                onClick={handlePrefer}
                disabled={preferring || isPreferred}
              >
                <Heart size={14} fill={isPreferred ? "currentColor" : "none"} className={cx(preferring && "animate-pulse")} />
                {isPreferred ? "Saved as Preferred" : preferring ? "Saving..." : "Prefer this Route"}
              </button>
            </div>
          )}
        </AnimatePresence>

        {/* Grid Stats */}
        <div className="grid grid-cols-2 gap-2 mb-5 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">Total Distance</span>
            <span className="text-base font-extrabold text-slate-800">{route.dist_km.toLocaleString()} <span className="text-xs font-semibold text-slate-500 text-normal">km</span></span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-0.5">Total Transfers</span>
            <span className="text-base font-extrabold text-slate-800">{route.changes}</span>
          </div>
        </div>

        {/* Legs List */}
        <div className="border-t border-slate-100 pt-4 flex flex-col gap-4">
          {route.segments.map((seg, si) => {
            const Icon = ICONS[seg.mode] || MapPin;
            return (
              <React.Fragment key={si}>
                {si > 0 && route.segments[si-1].mode !== seg.mode && (
                  <div className="bg-rose-50 border border-dashed border-rose-200 text-rose-600 rounded-xl p-2.5 text-xs font-bold text-center mx-2 shadow-sm">
                    🔄 Transfer at {route.segments[si-1].alight_station}
                  </div>
                )}
                <div className="flex gap-3.5 relative items-center">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
                    <Icon size={18} strokeWidth={2.5} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-extrabold text-slate-800 tracking-tight">{seg.service_no} — {seg.service_name}</div>
                    <div className="text-xs text-slate-500 font-medium my-0.5">{seg.board_station} → {seg.alight_station}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dep {seg.board_time} · Arr {seg.alight_time} {seg.stops.length ? `· ${seg.stops.length} stops` : ''}</div>
                  </div>
                  <div className="text-sm font-extrabold text-slate-800 whitespace-nowrap bg-slate-50 px-2 py-1 rounded-lg border border-slate-100">
                    ₹{seg.price.toLocaleString()}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
