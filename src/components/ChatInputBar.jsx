import React, { useState } from 'react';
import { Plus, Mic, Image, FileText, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatInputBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  return (
    <div className="w-full max-w-3xl mx-auto mt-16 relative z-20">
      <div className="relative flex items-center bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full py-3 px-5 shadow-[0_0_40px_rgba(0,0,0,0.5)] transition-all hover:bg-white/10 hover:border-white/20 hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]">
        
        {/* Plus Button with Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <motion.div animate={{ rotate: menuOpen ? 45 : 0 }} transition={{ duration: 0.2 }}>
              <Plus size={24} />
            </motion.div>
          </button>
          
          {/* Dropdown Menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute bottom-16 left-0 w-56 bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl flex flex-col space-y-1"
              >
                <button className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium">
                  <Image size={18} />
                  <span>Upload Image</span>
                </button>
                <button className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors text-sm font-medium">
                  <FileText size={18} />
                  <span>Upload Document</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Input Field */}
        <input 
          type="text" 
          placeholder="Ask anything..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent border-none outline-none text-white px-4 placeholder-zinc-500 font-medium text-lg w-full"
          style={{ fontFamily: "'Inter', sans-serif" }}
        />

        {/* Right Side Icons */}
        <div className="flex items-center space-x-2">
          {query.length > 0 ? (
            <button className="p-2.5 rounded-full text-white bg-blue-600 hover:bg-blue-500 transition-colors shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              <Send size={20} />
            </button>
          ) : (
            <button className="p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
              <Mic size={24} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatInputBar;
