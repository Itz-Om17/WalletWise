import React from 'react';
import { motion } from 'framer-motion';
import { Train, Plane, Bus, Car, MapPin, Clock, Ticket, ChevronRight, ArrowDown, X } from 'lucide-react';

const ICONS = { train: Train, flight: Plane, bus: Bus, cab: Car };
const MODE_COLORS = {
  train: 'bg-blue-100 text-blue-800 border-blue-200',
  bus: 'bg-green-100 text-green-800 border-green-200',
  flight: 'bg-orange-100 text-orange-800 border-orange-200',
  cab: 'bg-purple-100 text-purple-800 border-purple-200'
};

const MODE_EMOJI = { train: '🚂', bus: '🚌', cab: '🚕', flight: '✈️' };

export default function ItineraryPanel({ route, personaColor, personaName, personaIcon, onClose }) {
  if (!route || !route.segments) return null;

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 20, opacity: 0 }}
      className="bg-white border-l border-slate-200 h-full flex flex-col shadow-[-10px_0_30px_rgba(0,0,0,0.05)] overflow-hidden"
    >
      {/* Panel Header */}
      <div 
        className="relative flex-shrink-0"
        style={{ borderTop: `4px solid ${personaColor}` }}
      >
        <div className="h-28 overflow-hidden relative">
          <img 
            src="/itinerary_banner.png" 
            alt="Transport Hub" 
            className="w-full h-full object-cover opacity-60 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>

        <div className="px-5 pb-5 -mt-8 relative z-10">
          <button 
            autoFocus
            onClick={onClose}
            className="absolute top-0 right-4 p-2 bg-white/80 hover:bg-white rounded-full shadow-md text-slate-400 hover:text-slate-600 transition-all z-20"
          >
            <X size={18} />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{personaIcon}</span>
            <span className="text-sm font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">{personaName} Journey</span>
          </div>
          <h3 className="text-xl font-black text-slate-800 flex items-center gap-2 leading-tight">
            {route.src} <ChevronRight size={20} strokeWidth={3} className="text-slate-300" /> {route.dst}
          </h3>
          <div className="mt-3 flex items-center gap-4 text-xs font-bold">
            <div className="flex items-center gap-1.5 text-slate-500 bg-slate-100/50 px-2.5 py-1 rounded-lg">
              <Clock size={14} className="text-slate-400" /> {Math.floor(route.time_min / 60)}h {route.time_min % 60}m
            </div>
            <div className="flex items-center gap-1.5 text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100/50">
              <Ticket size={14} /> ₹{route.price_inr?.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Steps List */}
      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar bg-slate-50/30">
        <div className="relative">
          {/* Vertical line connector */}
          <div className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-slate-200 dashed-border"></div>

          {route.segments.map((seg, i) => {
            const Icon = ICONS[seg.mode] || MapPin;
            const isLast = i === route.segments.length - 1;

            return (
              <div key={i} className="mb-8 relative z-10 group">
                {/* Step indicator */}
                <div className="flex gap-4">
                  <div className={`w-10 h-10 rounded-full border-2 bg-white flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`} 
                       style={{ borderColor: personaColor }}>
                    <Icon size={18} style={{ color: personaColor }} strokeWidth={2.5} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${MODE_COLORS[seg.mode] || 'bg-slate-100 text-slate-600'}`}>
                        Step {i + 1}: {seg.mode}
                      </span>
                      <span className="text-sm font-black text-slate-800">₹{seg.price?.toLocaleString()}</span>
                    </div>

                    <div className="mt-2 bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md hover:border-slate-200">
                      <div className="font-extrabold text-sm text-slate-800 mb-1.5 flex items-center gap-2">
                        {MODE_EMOJI[seg.mode]} {seg.service_no} — {seg.service_name}
                      </div>

                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-slate-400 font-extrabold">DEPART</span>
                          <span className="text-slate-800">{seg.board_station}</span>
                          <span className="text-brand-light">{seg.board_time}</span>
                        </div>
                        <ArrowDown size={14} className="text-slate-300 rotate-[-90deg]" />
                        <div className="flex flex-col gap-0.5 text-right">
                          <span className="text-slate-400 font-extrabold">ARRIVE</span>
                          <span className="text-slate-800">{seg.alight_station}</span>
                          <span className="text-brand-light">{seg.alight_time}</span>
                        </div>
                      </div>

                      {seg.stops && seg.stops.length > 0 && (
                        <div className="mt-3 pt-3 border-t border-slate-50 flex items-center gap-2 overflow-x-auto no-scrollbar">
                          <span className="text-[9px] font-black uppercase tracking-tighter text-slate-300 flex-shrink-0">Via</span>
                          {seg.stops.slice(0, 3).map((s, idx) => (
                            <span key={idx} className="bg-slate-50 text-[9px] font-bold text-slate-500 px-1.5 py-0.5 rounded whitespace-nowrap">
                              {s.code || s.name}
                            </span>
                          ))}
                          {seg.stops.length > 3 && (
                            <span className="text-[9px] font-bold text-slate-400">+{seg.stops.length - 3}</span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Transfer text */}
                    {!isLast && (
                      <div className="mt-4 flex items-center gap-3">
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-100 to-transparent"></div>
                        <div className="bg-rose-50 border border-rose-100/50 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                          <span className="text-[10px] font-black text-rose-600 uppercase tracking-widest">🔄 Transfer at {seg.alight_station}</span>
                        </div>
                        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-rose-100 to-transparent"></div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* End of Journey */}
          <div className="flex gap-4 relative z-10 pt-2">
            <div className="w-10 h-10 rounded-full border-2 border-slate-200 bg-white flex items-center justify-center shadow-sm">
              <span className="text-lg">🏁</span>
            </div>
            <div className="flex-1 py-1.5">
              <span className="text-xs font-black text-slate-800">Final Destination Reached</span>
              <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-widest">{route.dst}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
