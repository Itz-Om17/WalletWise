import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Map, MapPin, Zap, Train, Bus, Plane, Sparkles, Navigation } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden font-sans relative">
      <div className="absolute top-0 right-0 w-full h-[50vh] bg-gradient-to-b from-brand-dark/10 to-transparent pointer-events-none"></div>
      
      {/* Navbar */}
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2 text-brand-dark font-extrabold text-2xl tracking-tight">
          <Map size={32} className="text-brand-light" /> WalletWise
        </div>
        <div>
          <button 
            onClick={() => navigate('/login')}
            className="bg-white text-brand-dark hover:bg-slate-100 font-bold py-2.5 px-6 rounded-full border border-slate-200 shadow-sm transition-all text-sm"
          >
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="container mx-auto px-6 pt-20 pb-32 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          className="flex-1 flex flex-col gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={childVariants} className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 font-bold px-4 py-1.5 rounded-full text-sm w-fit border border-indigo-200">
            <Sparkles size={16} /> WalletWise v2 AI Routing
          </motion.div>
          <motion.h1 variants={childVariants} className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-brand-dark to-brand-light">
            Find the quickest multi-modal routes automatically.
          </motion.h1>
          <motion.p variants={childVariants} className="text-lg lg:text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
            Stop checking multiple apps. Our AI engine natively evaluates Trains, Buses, and Flights across thousands of stations simultaneously to build hyper-optimized multi-leg itineraries instantly.
          </motion.p>
          <motion.div variants={childVariants} className="flex gap-4 pt-4">
            <button 
              onClick={() => navigate('/login')}
              className="bg-brand-dark hover:bg-brand-light text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-brand-dark/30 transition-all flex items-center gap-2 text-lg hover:-translate-y-1"
            >
              Start Planning <Navigation size={20} />
            </button>
          </motion.div>
        </motion.div>

        {/* Hero Visual Mockup */}
        <motion.div 
          className="flex-1 w-full max-w-lg relative"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-light to-purple-600 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 relative overflow-hidden transform -rotate-1 hover:rotate-0 transition-transform duration-500 cursor-default">
            
            <div className="flex justify-between items-center mb-6">
              <div className="bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full text-xs flex items-center gap-1">
                💰 Budget Persona
              </div>
              <div className="text-slate-400 font-semibold text-sm">₹8,450</div>
            </div>

            <div className="flex gap-4 items-center mb-6">
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-brand-light rounded-full border-4 border-indigo-100"></div>
                <div className="w-1 h-12 bg-slate-200"></div>
                <div className="w-4 h-4 bg-brand-dark rounded-full border-4 border-indigo-100"></div>
              </div>
              <div className="flex-1 flex flex-col justify-between py-1 h-full gap-5">
                <div>
                  <h4 className="font-bold text-slate-800">Mumbai (CSMT)</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1"><Train size={12} className="inline mr-1"/> Train Express</p>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Delhi (NDLS)</h4>
                  <p className="text-xs text-slate-500 font-medium mt-1"><Plane size={12} className="inline mr-1"/> Flight Transfer</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 grid grid-cols-2 gap-2 text-center">
               <div>
                  <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Time</div>
                   <div className="text-lg font-extrabold text-slate-800">14h 30m</div>
               </div>
               <div>
                  <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Distance</div>
                   <div className="text-lg font-extrabold text-slate-800">1,340 km</div>
               </div>
            </div>

          </div>
        </motion.div>
      </main>

    </div>
  );
}
