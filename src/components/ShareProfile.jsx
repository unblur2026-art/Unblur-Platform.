import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Copy, Share2, Twitter, Linkedin, Github, Check } from 'lucide-react';

const ShareProfile = ({ onBack }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate random block pattern for a mock QR code effect
  const [blocks, setBlocks] = useState([]);
  useEffect(() => {
    setBlocks(Array.from({ length: 64 }, () => Math.random() > 0.4));
  }, []);

  return (
    <div className="w-full h-full flex flex-col pt-10 px-8 pb-20 items-center">
      <button onClick={onBack} className="text-zinc-400 hover:text-white mb-8 flex items-center gap-2 transition-colors self-start md:ml-32">
        <ArrowLeft size={20} />
        Back to Profile
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] flex flex-col items-center text-center shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
          <Share2 size={36} />
        </div>
        
        <h2 className="text-3xl font-extrabold text-white mb-2">Share Profile</h2>
        <p className="text-zinc-400 mb-10 text-sm">Anyone with this link can view your public profile.</p>

        <div className="w-48 h-48 bg-white p-3 rounded-2xl mb-10 flex items-center justify-center shadow-xl">
          {/* Mock QR Code Pattern */}
          <div className="w-full h-full bg-zinc-200 grid grid-cols-8 grid-rows-8 gap-0.5 p-1 rounded-lg">
             {blocks.map((isActive, i) => (
               <div key={i} className={`rounded-[1px] ${isActive ? 'bg-zinc-950' : 'bg-transparent'}`} />
             ))}
          </div>
        </div>

        <div className="w-full flex items-center gap-2 p-2 bg-black/40 border border-white/10 rounded-xl mb-8">
          <span className="flex-1 text-sm text-zinc-300 truncate pl-3 font-medium text-left">unblur.io/u/shrutidaware</span>
          <button 
            onClick={handleCopy}
            className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
          >
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
          </button>
        </div>

        <div className="flex gap-5">
          <button className="w-12 h-12 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] border border-[#1DA1F2]/20 flex items-center justify-center hover:bg-[#1DA1F2]/20 hover:scale-110 transition-all">
            <Twitter size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] border border-[#0A66C2]/20 flex items-center justify-center hover:bg-[#0A66C2]/20 hover:scale-110 transition-all">
            <Linkedin size={20} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/10 text-white border border-white/10 flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all">
            <Github size={20} />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ShareProfile;
