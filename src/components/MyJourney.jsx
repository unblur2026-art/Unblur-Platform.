import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MyJourney = () => {
  const [hoveredSection, setHoveredSection] = useState(null);

  const alerts = {
    red: "youre drowning",
    orange: "drowning alert",
    white: "good",
    blue: "cool"
  };

  return (
    <div className="w-full flex flex-col items-center py-10 space-y-16">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
        Your journey until now
      </h2>

      <div className="flex flex-col items-center justify-center gap-12 w-full">
        {/* Journey Meter - Full Circle */}
        <div className="relative w-96 h-96 flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
            <defs>
              <linearGradient id="meterGradientFull" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff4d4d" /> {/* Red */}
                <stop offset="33%" stopColor="#ffa500" /> {/* Orange */}
                <stop offset="66%" stopColor="#ffffff" /> {/* White */}
                <stop offset="100%" stopColor="#00d8ff" /> {/* Blue */}
              </linearGradient>
            </defs>
            
            {/* Background Full Circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="10"
            />
            
            {/* Gradient Full Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="url(#meterGradientFull)"
              strokeWidth="10"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />

            {/* Interaction Sectors (Quadrants) */}
            {/* Red area (Top Left) */}
            <path
              d="M 50 10 A 40 40 0 0 0 10 50"
              fill="none"
              stroke="transparent"
              strokeWidth="12"
              onMouseEnter={() => setHoveredSection('red')}
              onMouseLeave={() => setHoveredSection(null)}
              className="cursor-pointer"
            />
            {/* Orange area (Bottom Left) */}
            <path
              d="M 10 50 A 40 40 0 0 0 50 90"
              fill="none"
              stroke="transparent"
              strokeWidth="12"
              onMouseEnter={() => setHoveredSection('orange')}
              onMouseLeave={() => setHoveredSection(null)}
              className="cursor-pointer"
            />
            {/* White area (Bottom Right) */}
            <path
              d="M 50 90 A 40 40 0 0 0 90 50"
              fill="none"
              stroke="transparent"
              strokeWidth="12"
              onMouseEnter={() => setHoveredSection('white')}
              onMouseLeave={() => setHoveredSection(null)}
              className="cursor-pointer"
            />
            {/* Blue area (Top Right) */}
            <path
              d="M 90 50 A 40 40 0 0 0 50 10"
              fill="none"
              stroke="transparent"
              strokeWidth="12"
              onMouseEnter={() => setHoveredSection('blue')}
              onMouseLeave={() => setHoveredSection(null)}
              className="cursor-pointer"
            />
          </svg>

          {/* Alert Message Overlay */}
          <AnimatePresence>
            {hoveredSection && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute text-center"
              >
                <div className={`px-6 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl transition-colors duration-500
                  ${hoveredSection === 'red' ? 'border-red-500/50 text-red-100 bg-red-500/20 shadow-red-500/30' : 
                    hoveredSection === 'orange' ? 'border-orange-500/50 text-orange-100 bg-orange-500/20 shadow-orange-500/30' :
                    hoveredSection === 'white' ? 'border-white/50 text-white bg-white/20 shadow-white/30' :
                    'border-blue-500/50 text-blue-100 bg-blue-500/20 shadow-blue-500/30'}`}
                >
                  <span className="text-xl font-black uppercase tracking-widest">{alerts[hoveredSection]}</span>
                </div>
              </motion.div>
            )}
            {!hoveredSection && (
               <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="absolute flex flex-col items-center"
             >
               <span className="text-5xl font-bold text-white/20 tracking-tighter">PROGRESS</span>
               <span className="text-xs text-zinc-500 tracking-[0.5em] uppercase mt-2">Overall Stats</span>
             </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Action Buttons - Vertical Stack */}
      <div className="flex flex-col space-y-6 w-full max-w-2xl px-4">
        <StackButton label="LEARNING PATH" color="rgba(59, 130, 246, 0.6)" textColor="text-blue-400" />
        <StackButton label="WISH LEARN" color="rgba(255, 255, 255, 0.4)" textColor="text-white" />
        <StackButton label="COMPLETED PATH" color="rgba(34, 197, 94, 0.6)" textColor="text-green-400" />
      </div>
    </div>
  );
};

const StackButton = ({ label, color, textColor }) => (
  <motion.button
    whileHover={{ scale: 1.02, x: 10 }}
    whileTap={{ scale: 0.98 }}
    className={`relative w-full py-8 rounded-3xl bg-white/5 border border-white/10 overflow-hidden group transition-all duration-300 flex items-center px-12`}
  >
    <div 
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl pointer-events-none"
      style={{ background: `radial-gradient(circle at left, ${color} 0%, transparent 80%)` }}
    />
    <div className={`relative z-10 text-2xl font-black tracking-widest ${textColor} text-left`}>
      {label}
    </div>
    <div className="ml-auto relative z-10 opacity-20 group-hover:opacity-100 transition-opacity duration-300">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 18 6-6-6-6"/>
      </svg>
    </div>
    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </motion.button>
);

export default MyJourney;
