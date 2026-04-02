import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Share2, MoreHorizontal } from 'lucide-react';

const NoteEditor = ({ title, onBack }) => {
  const [content, setContent] = useState('');
  const textareaRef = useRef(null);

  // Auto-focus on mount to ensure blinking cursor
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-5xl flex flex-col items-center min-h-[80vh] relative z-20"
    >
      {/* Top Navigation Strip */}
      <div className="w-full flex items-center justify-between mb-12 px-4 opacity-60 hover:opacity-100 transition-opacity duration-300">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors group px-4 py-2 bg-white/5 rounded-full border border-white/5 hover:border-white/20"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold uppercase tracking-widest font-['Inter']">BACK TO NOTES</span>
        </button>

        <div className="flex items-center space-x-6 text-white/50">
          <button className="hover:text-white transition-colors"><Save className="w-5 h-5" /></button>
          <button className="hover:text-white transition-colors"><Share2 className="w-5 h-5" /></button>
          <button className="hover:text-white transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Centered Uppercase Title */}
      <motion.h1 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent uppercase text-center mb-16"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {title}
      </motion.h1>

      {/* Notion-style Text Editor Area */}
      <div className="w-full flex-1 flex flex-col items-center">
        <div className="w-full bg-white/[0.02] backdrop-blur-3xl border-x border-t border-white/10 rounded-t-[3rem] p-12 pb-0">
          <textarea
            ref={textareaRef}
            placeholder="START WRITING YOUR THOUGHTS..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-[60vh] bg-transparent border-none outline-none text-white/90 text-lg md:text-xl font-medium leading-relaxed tracking-wide resize-none placeholder:text-white/10"
            style={{ 
              fontFamily: "'Inter', sans-serif",
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
          />
        </div>
        
        {/* Footer info or stats if needed */}
        <div className="w-full bg-white/[0.04] border-x border-b border-white/10 rounded-b-[3rem] p-4 flex justify-between items-center px-12">
           <span className="text-[9px] text-zinc-600 font-bold tracking-[0.2em] uppercase">AUTO-SAVED TO CLOUD</span>
           <span className="text-[9px] text-zinc-600 font-bold tracking-[0.2em] uppercase">{content.length} CHARACTERS</span>
        </div>
      </div>
    </motion.div>
  );
};

export default NoteEditor;
