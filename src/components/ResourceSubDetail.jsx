import React from 'react';
import { motion } from 'framer-motion';
import { Plus, ArrowLeft } from 'lucide-react';

const ResourceSubDetail = ({ title, onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-5xl flex flex-col items-center min-h-[70vh] relative z-20"
    >
      {/* Back Button */}
      <div className="w-full flex justify-start mb-16 px-4">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-zinc-500 hover:text-white transition-colors group px-6 py-3 bg-white/5 rounded-full border-2 border-white/5 hover:border-white/20"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-black uppercase tracking-widest">BACK</span>
        </button>
      </div>

      {/* Centered Uppercase Title */}
      <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-5xl md:text-7xl font-black tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent uppercase text-center mb-32"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {title}
      </motion.h2>

      {/* Oval ADD Button in Center */}
      <div className="flex flex-1 items-center justify-center w-full">
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.15)" }}
          whileTap={{ scale: 0.95 }}
          className="relative px-24 py-10 rounded-[100px] bg-white/5 border-2 border-white/10 group overflow-hidden transition-all duration-500 flex items-center justify-center space-x-4 h-24"
        >
          {/* Internal Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none bg-white/10" />

          <Plus className="w-8 h-8 text-white relative z-10" />
          <span className="text-3xl font-black text-white tracking-[0.2em] relative z-10 uppercase">
            ADD
          </span>
          
          {/* Outer Border Glow */}
          <div className="absolute inset-0 rounded-[100px] border-2 border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ResourceSubDetail;
