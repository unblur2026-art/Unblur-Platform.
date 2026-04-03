import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Edit2, Mail, Phone, Briefcase, Settings, Bell, Shield, 
  LogOut, ChevronRight, Camera, X, Share2, Copy, 
  MessageCircle, Globe, Link, Check 
} from 'lucide-react';

const ShareModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md bg-zinc-900 border border-white/10 p-8 rounded-3xl flex flex-col items-center text-center shadow-[0_8px_32px_rgba(0,0,0,0.8)] relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full">
          <X size={20} />
        </button>

        <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
          <Share2 size={32} />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Share Profile</h2>
        <p className="text-zinc-400 mb-8 text-sm">Anyone with this link can view your public profile.</p>

        <div className="w-full flex items-center gap-2 p-2 bg-black/40 border border-white/10 rounded-xl mb-8">
          <span className="flex-1 text-sm text-zinc-300 truncate pl-3 font-medium text-left">unblur.io/u/shrutidaware</span>
          <button 
            onClick={handleCopy}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
          >
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
          </button>
        </div>

        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] border border-[#1DA1F2]/20 flex items-center justify-center hover:bg-[#1DA1F2]/20 transition-all font-bold"><MessageCircle size={20} /></button>
          <button className="w-12 h-12 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] border border-[#0A66C2]/20 flex items-center justify-center hover:bg-[#0A66C2]/20 transition-all font-bold"><Globe size={20} /></button>
          <button className="w-12 h-12 rounded-full bg-white/10 text-white border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all font-bold"><Link size={20} /></button>
        </div>
      </motion.div>
    </div>
  );
};

const SettingItem = ({ icon, title, subtitle, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all text-left group"
  >
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-white/10 transition-all">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-medium text-[15px]">{title}</h3>
        <p className="text-zinc-500 text-sm mt-0.5">{subtitle}</p>
      </div>
    </div>
    <ChevronRight size={20} className="text-zinc-600 group-hover:text-white transition-colors" />
  </button>
);

const Profile = ({ onViewChange }) => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  return (
    <div className="w-full flex flex-col items-center lg:pr-32">
      {/* Centered Page Title */}
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-extrabold tracking-tighter bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent mb-12 uppercase text-center"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        Your Profile
      </motion.h2>

      {/* Shifted Left Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-3xl self-start pb-20"
      >
        {/* Main Profile Info Container */}
        <div className="relative px-8 pt-8 pb-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] mt-10">
          
          {/* Profile Picture & Action Buttons */}
          <div className="flex justify-between items-start mb-8">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full border-4 border-zinc-950 overflow-hidden shadow-[0_0_30px_rgba(59,130,246,0.3)] bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <span className="text-4xl font-bold text-zinc-600">S</span>
              </div>
              <button className="absolute bottom-2 right-2 p-2 bg-blue-600 rounded-full text-white shadow-lg hover:bg-blue-500 transition-colors font-bold">
                <Camera size={16} />
              </button>
            </div>

            <div className="flex gap-3 mt-2">
              <button 
                onClick={() => onViewChange('edit-profile')}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 rounded-xl text-white font-medium flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              >
                <Edit2 size={16} />
                Edit Profile
              </button>
              <button 
                onClick={() => setIsShareModalOpen(true)}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-medium transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              >
                <Share2 size={16} />
                Share Profile
              </button>
            </div>
          </div>

          {/* Text Details */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-1">Shruti Daware</h1>
            <p className="text-blue-400 font-medium flex items-center gap-2 mb-4">
              <Briefcase size={16} />
              Software Engineer / Tech Enthusiast
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mt-6">
              <div className="flex items-center gap-3 text-zinc-300 bg-white/5 py-3 px-4 rounded-xl border border-white/5 flex-1">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold"><Mail size={20} /></div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Email directly</p>
                  <p className="text-sm font-medium">shruti.daware@unblur.io</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-zinc-300 bg-white/5 py-3 px-4 rounded-xl border border-white/5 flex-1">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold"><Phone size={20} /></div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Mobile number</p>
                  <p className="text-sm font-medium">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-8" />

          {/* Settings Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white mb-6">Account Settings</h2>
            
            <div className="grid grid-cols-1 gap-4 border-b border-white/5 pb-8 mb-4">
              <SettingItem 
                icon={<Settings />} 
                title="General Preferences" 
                subtitle="Language, timezone, appearance" 
                onClick={() => onViewChange('settings-general')}
              />
              <SettingItem 
                icon={<Shield />} 
                title="Login & Security" 
                subtitle="Passwords, 2FA, connected devices" 
                onClick={() => onViewChange('settings-security')}
              />
              <SettingItem 
                icon={<Bell />} 
                title="Notifications" 
                subtitle="Email updates, push notifications" 
                onClick={() => onViewChange('settings-notifications')}
              />
            </div>

            <button className="w-full mt-4 py-4 px-6 rounded-2xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-500 font-semibold flex items-center justify-center gap-3 transition-all">
              <LogOut size={20} />
              Log Out of Unblur
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isShareModalOpen && (
          <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Profile;
