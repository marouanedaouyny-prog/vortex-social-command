'use client';

import { Search, Bell, Plus, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const pageNames: Record<string, string> = {
  dashboard: 'Dashboard',
  analytics: 'Analytics',
  publish: 'Publish Studio',
  calendar: 'Content Calendar',
  'ai-studio': 'AI Studio',
  library: 'Media Library',
  hashtags: 'Hashtag Manager',
};

export default function TopBar({ page }: { page: string }) {
  return (
    <header className="h-[80px] px-8 flex items-center justify-between border-b border-[rgba(0,245,255,0.12)] backdrop-blur-xl sticky top-0 z-40 bg-[rgba(2,4,8,0.8)]">
      <div>
        <div className="text-xs font-['Orbitron'] tracking-[4px] text-[var(--neon-cyan)] uppercase">
          // VORTEX COMMAND CENTER
        </div>
        <h1 className="text-2xl font-bold text-white mt-1">
          {pageNames[page] || 'Dashboard'}
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <motion.div 
          className="flex items-center gap-2 bg-[rgba(131,56,236,0.1)] border border-[rgba(131,56,236,0.3)] rounded-lg px-3 py-2"
          whileHover={{ scale: 1.02 }}
        >
          <Zap size={16} className="text-[var(--neon-purple)]" />
          <span className="text-xs font-['Space_Mono'] text-[var(--neon-purple)]">AI ENGINE ACTIVE</span>
          <span className="w-2 h-2 rounded-full bg-[var(--neon-purple)] animate-pulse" />
        </motion.div>

        <motion.div 
          className="flex items-center gap-2 bg-[rgba(6,214,160,0.1)] border border-[rgba(6,214,160,0.3)] rounded-full px-4 py-2"
          whileHover={{ scale: 1.02 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-green)] animate-bounce" />
          <span className="text-xs font-['Space_Mono'] text-[var(--neon-green)]">4 Accounts Live</span>
        </motion.div>

        <div className="relative">
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a6080]" 
          />
          <input 
            type="text" 
            placeholder="Search..."
            className="bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)] rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-[#4a6080] focus:outline-none focus:border-[rgba(0,245,255,0.3)] w-48 transition-all"
          />
        </div>

        <motion.button 
          className="w-10 h-10 rounded-lg bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)] flex items-center justify-center text-[var(--neon-cyan)] hover:bg-[rgba(0,245,255,0.08)] transition-colors relative"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[var(--neon-pink)]" />
        </motion.button>

        <motion.button 
          className="px-4 py-2 rounded-lg bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)] text-[var(--neon-cyan)] text-sm font-semibold hover:bg-[rgba(0,245,255,0.08)] transition-colors flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={16} />
          Connect
        </motion.button>

        <motion.button 
          className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)] text-black text-sm font-bold shadow-[0_0_20px_rgba(0,245,255,0.3)] flex items-center gap-2"
          whileHover={{ scale: 1.02, boxShadow: '0 0 35px rgba(0,245,255,0.6)' }}
          whileTap={{ scale: 0.98 }}
        >
          <Zap size={16} />
          Quick Publish
        </motion.button>
      </div>
    </header>
  );
}
