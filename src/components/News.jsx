import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Importing generated assets
import openaiFundingImg from '../assets/news/openai_funding_news_1775135929774.png';
import trending1Img from '../assets/news/trending_news_1_1775136238814.png';
import trending2Img from '../assets/news/trending_news_2_1775136372371.png';
import infraImg from '../assets/news/news_infra_1775136401810.png';
import multimodalImg from '../assets/news/news_multimodal_1775136546982.png';
import strategyImg from '../assets/news/news_strategy_1775136503093.png';

const newsData = {
  latest: {
    id: 'l1',
    headline: "OpenAI closes a massive $122B funding round",
    summary: "Major AI news features OpenAI closing a $122B funding round, while Meta announces new custom AI chips (MTIA) to reduce dependency on Nvidia.",
    fullText: "Major AI news for April 1-2, 2026, features OpenAI closing a historic $122B funding round, fundamentally shifting market dynamics. Concurrently, Meta announced new custom AI chips (MTIA) to aggressively reduce their dependency on Nvidia's hardware stack. Key developments across the sector include Microsoft expanding AI agent functionality, Anthropic addressing a critical Claude code leak, and massive investments in modular AI infrastructure driving record energy demand globally at Google.",
    image: openaiFundingImg,
    category: "LATEST NEWS"
  },
  trending: [
    {
      id: 't1',
      headline: "Anthropic addresses Claude code leak amid massive market shifts",
      summary: "High-stakes developments unfold as Anthropic handles a leak, OpenAI secures funding, and major layoffs occur at legacy tech giants.",
      fullText: "Trending AI news includes high-stakes developments: Anthropic is urgently addressing a Claude AI code leak, while OpenAI closes its massive funding round. Major layoffs at tech giants like Oracle are happening alongside these sweeping AI advancements, fueling intense socio-economic debates on job disruption. Meanwhile, Stanford research finds major chatbots often give harmful advice in localized settings, and AI startups like Musk's xAI continue to evolve aggressively.",
      image: trending1Img,
      category: "TRENDING NEWS"
    },
    {
      id: 't2',
      headline: "AI Landscape dominated by security breaches and enterprise rollout",
      summary: "The global AI landscape faces intense scrutiny following security breaches and rapid integration into military systems.",
      fullText: "As of April 1-2, 2026, the artificial intelligence landscape is completely dominated by news of massive funding injections, significant security breaches at major AI firms, and rapidly intensifying integration of agentic AI into both massive enterprise workflows and military-grade applications worldwide.",
      image: trending2Img,
      category: "TRENDING NEWS"
    }
  ],
  tillDate: [
    {
      id: 'd1',
      headline: "Infrastructure & Hardware shifts toward 'Fractional GPUs'",
      summary: "The industry is moving toward fractional computing and neoclouds to drastically lower costs for model training.",
      fullText: "Infrastructure & Hardware: The tech industry is moving rapidly toward \"fractional GPUs\" and neoclouds to lower operational costs for training and fine-tuning. Companies like Nvidia are offering Multi-Instance GPU (MIG) technology to maximize chip utilization, allowing smaller enterprises to compete without building billion-dollar hardware clusters.",
      image: infraImg,
      category: "INFRASTRUCTURE"
    },
    {
      id: 'd2',
      headline: "Shift in AI Strategy: From Assistive to Autonomous Agents",
      summary: "Gartner predicts over 50% of enterprises will move away from simple copilots toward fully autonomous agents by 2028.",
      fullText: "Shift in AI Strategy: Gartner predicts that by 2028, over 50% of massive enterprises will move entirely away from simple \"assistive AI\" (copilots) toward autonomous agents that have delegated authority to execute entire workflows, make financial decisions, and achieve outcomes without human oversight.",
      image: strategyImg,
      category: "STRATEGY"
    },
    {
      id: 'd3',
      headline: "Multimodal AI Revolution changes content processing",
      summary: "Leading models from OpenAI and Google have evolved beyond text to process video, voice, and robust spatial data.",
      fullText: "Multimodal AI Revolution: Leading models, such as those from OpenAI and Google, have evolved far beyond text to process and generate combined content (video, voice, spatial mapping, and text) simultaneously. Google’s Veo 3 and Anthropic’s Claude 4.6 are leading this trend, offering 1-million-token context windows capable of analyzing hours of raw video and complex architectural documents instantly.",
      image: multimodalImg,
      category: "INNOVATION"
    },
    {
      id: 'd4',
      headline: "Rise of Agentic AI dominating Enterprise Operations",
      summary: "AI has shifted from chatbots to autonomous agents capable of complex workflow execution, deeply adopted across supply chains.",
      fullText: "Rise of Agentic AI in Enterprise: AI has officially shifted from responsive chatbots to autonomous \"agents\" capable of planning, forecasting, and executing multi-step workflows. Companies are heavily expanding these agents to manage physical operations, with 83% of surveyed enterprises using or actively planning to use agentic AI for critical tasks like automating global supply chains and massive software infrastructure development.",
      image: trending1Img, // Reusing high tech image due to image generation constraints
      category: "ENTERPRISE"
    }
  ]
};

const NewsCard = ({ news, onClick, isLarge = false }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.01 }}
    onClick={() => onClick(news)}
    className={`group relative overflow-hidden bg-black/40 border border-white/10 rounded-3xl cursor-pointer backdrop-blur-md transition-all duration-500 hover:border-white/30 hover:shadow-2xl hover:shadow-white/5 ${isLarge ? 'md:flex-row flex-col flex' : 'flex flex-col'}`}
  >
    <div className={`relative overflow-hidden ${isLarge ? 'md:w-1/2 w-full aspect-video md:aspect-auto' : 'w-full aspect-video'}`}>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
      <motion.img 
        src={news.image} 
        alt={news.headline}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute bottom-4 left-4 z-20">
        <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black tracking-widest uppercase text-white">
          {news.category}
        </span>
      </div>
    </div>
    
    <div className={`p-6 flex flex-col justify-center ${isLarge ? 'md:w-1/2 w-full p-10' : 'flex-1'}`}>
      <h3 className={`font-black text-white uppercase tracking-tight mb-4 ${isLarge ? 'text-2xl md:text-4xl leading-none' : 'text-xl leading-tight'}`}>
        {news.headline}
      </h3>
      <p className="text-zinc-400 font-medium leading-relaxed mb-6 line-clamp-3">
        {news.summary}
      </p>
      
      <div className="mt-auto flex items-center gap-2 text-zinc-500 font-bold uppercase tracking-widest text-[10px] group-hover:text-white transition-colors">
        Read Full Article
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
      </div>
    </div>
  </motion.div>
);

const NewsModal = ({ news, onClose }) => {
  const [liked, setLiked] = useState(false);
  
  if (!news) return null;
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 sm:p-8"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={onClose} />
      
      <motion.div 
        initial={{ y: 50, scale: 0.95, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 20, scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-zinc-950 border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-white hover:text-black transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>

        <div className="overflow-y-auto flex-1 w-full hide-scrollbar">
          <div className="w-full relative h-[40vh] min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent z-10" />
            <img src={news.image} alt={news.headline} className="w-full h-full object-cover" />
            
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 z-20">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black tracking-widest uppercase text-white mb-6 inline-block">
                {news.category}
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tighter leading-none shadow-black drop-shadow-lg">
                {news.headline}
              </h2>
            </div>
          </div>

          <div className="p-8 md:p-12 pt-4">
            <p className="text-zinc-300 text-lg md:text-xl font-medium leading-relaxed opacity-90">
              {news.fullText}
            </p>
          </div>
        </div>

        {/* Social Action Bar */}
        <div className="p-6 md:px-12 bg-zinc-900/50 border-t border-white/5 flex items-center justify-between backdrop-blur-lg">
          <div className="flex items-center gap-6">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setLiked(!liked)}
              className="flex items-center gap-3 text-zinc-400 hover:text-pink-500 transition-colors group"
            >
              <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${liked ? 'bg-pink-500/20 border-pink-500 text-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.4)]' : 'bg-white/5 border-white/10 group-hover:border-pink-500/50'}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.5"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-0.5">Appreciate</div>
                <div className={`font-black ${liked ? 'text-pink-500' : 'text-white'}`}>{liked ? '24.1K' : '24K'}</div>
              </div>
            </motion.button>

            <motion.button 
              whileTap={{ scale: 0.9 }}
              className="flex items-center gap-3 text-zinc-400 hover:text-cyan-400 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full border bg-white/5 border-white/10 group-hover:border-cyan-400/50 flex items-center justify-center transition-all">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-0.5">Discuss</div>
                <div className="font-black text-white">842</div>
              </div>
            </motion.button>
          </div>
          
          <button className="hidden sm:flex px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Share Story
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const News = () => {
  const [selectedNews, setSelectedNews] = useState(null);
  
  // Format current date: e.g. "APRIL 2, 2026"
  const formattedDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date()).toUpperCase();

  return (
    <div className="w-full h-full flex flex-col items-center py-10 pb-32 space-y-20">
      
      {/* Header */}
      <div className="text-center w-full relative">
        <h1 className="text-7xl md:text-9xl font-black text-white tracking-tighter uppercase mb-4 shadow-black drop-shadow-2xl relative z-10">
          News
        </h1>
        <div className="text-sm md:text-base font-bold tracking-[0.5em] text-zinc-500 uppercase z-10 relative">
          The Intelligent Network
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-40 bg-zinc-600/20 blur-[100px] pointer-events-none" />
      </div>

      <div className="w-full max-w-6xl px-4 space-y-24">
        
        {/* Latest News Section */}
        <section>
          <h2 className="text-lg md:text-xl font-black tracking-[0.4em] text-cyan-400 uppercase mb-8 flex items-center gap-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Latest News
          </h2>
          <NewsCard news={newsData.latest} onClick={setSelectedNews} isLarge={true} />
        </section>

        {/* Trending News Section */}
        <section>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h2 className="text-base md:text-lg font-black tracking-[0.3em] text-white uppercase">
              Trending News
            </h2>
            <span className="px-2 py-1 bg-pink-500/20 text-pink-500 text-[8px] font-black tracking-widest uppercase rounded">Hot</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {newsData.trending.map(item => (
              <NewsCard key={item.id} news={item} onClick={setSelectedNews} />
            ))}
          </div>
        </section>

        {/* Dated News Section */}
        <section>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h2 className="text-base md:text-lg font-black tracking-[0.3em] text-white uppercase">
              News till {formattedDate}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {newsData.tillDate.map(item => (
              <NewsCard key={item.id} news={item} onClick={setSelectedNews} />
            ))}
          </div>
        </section>

      </div>

      {/* Modal Popup overlay */}
      <AnimatePresence>
        {selectedNews && (
          <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default News;
