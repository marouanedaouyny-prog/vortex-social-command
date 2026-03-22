'use client';

import { useStore } from '@/store';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  BarChart3, 
  Rocket, 
  Calendar, 
  Bot, 
  Library, 
  Hash, 
  Settings, 
  User 
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio' },
  { id: 'library', icon: Library, label: 'Library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags' },
];

export default function Sidebar() {
  const { activePage, setActivePage, accounts } = useStore();
  
  const connectedCount = accounts.filter(a => a.status === 'connected').length;

  return (
    <aside className="w-[72px] lg:w-[240px] min-h-screen bg-gradient-to-b from-[rgba(0,245,255,0.05)] to-[rgba(131,56,236,0.05)] border-r border-[rgba(0,245,255,0.12)] flex flex-col items-center py-6 gap-2 sticky top-0 h-screen backdrop-blur-xl z-50 transition-all duration-300">
      <motion.div 
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="w-[42px] h-[42px] bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-purple)] rounded-xl flex items-center justify-center font-['Orbitron'] text-sm font-black text-black mb-6 shadow-[0_0_20px_rgba(0,245,255,0.4)]"
        style={{ animation: 'glow 3s ease-in-out infinite' }}
      >
        VX
      </motion.div>

      <nav className="flex flex-col gap-2 w-full px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`
                w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all duration-300 border relative
                ${isActive 
                  ? 'bg-[rgba(0,245,255,0.1)] border-[rgba(0,245,255,0.3)] shadow-[0_0_15px_rgba(0,245,255,0.2)]' 
                  : 'border-transparent hover:bg-[rgba(0,245,255,0.05)]'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Icon 
                size={20} 
                className={isActive ? 'text-[var(--neon-cyan)]' : 'text-[#4a6080]'} 
              />
              <span 
                className={`
                  hidden lg:block text-sm font-semibold transition-colors
                  ${isActive ? 'text-white' : 'text-[#4a6080]'}
                `}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute right-[-8px] w-[3px] h-6 bg-[var(--neon-cyan)] rounded-full shadow-[0_0_8px_var(--neon-cyan)]"
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-2 w-full px-3">
        <motion.button
          className="w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all duration-300 border border-transparent hover:bg-[rgba(0,245,255,0.05)]"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings size={20} className="text-[#4a6080]" />
          <span className="hidden lg:block text-sm text-[#4a6080]">Settings</span>
        </motion.button>
        
        <div className="flex items-center justify-center gap-2 py-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--neon-pink)] to-[var(--neon-purple)] border-2 border-[rgba(0,245,255,0.3)]" />
        </div>
        
        <div className="hidden lg:flex items-center justify-center gap-2 py-2 text-[10px] text-[var(--neon-green)] font-['Space_Mono']">
          <span className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
          {connectedCount} Accounts Live
        </div>
      </div>
    </aside>
  );
}
