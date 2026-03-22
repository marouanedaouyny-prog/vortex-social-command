'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  LayoutDashboard, BarChart3, Rocket, Calendar, Bot, 
  Library, Hash, Settings, Plus, Zap, LogOut,
  TrendingUp, TrendingDown, Eye, Heart, Target, Video,
  Loader2
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const demoStats = [
  { icon: Eye, label: 'Total Reach', value: '2.4M', delta: 18.4, color: '#00f5ff' },
  { icon: Heart, label: 'Engagement', value: '847K', delta: -3.1, color: '#ff006e' },
  { icon: Target, label: 'Viral Score', value: '9.2', delta: 0, color: '#ffbe0b' },
  { icon: Video, label: 'Videos', value: '134', delta: 12, color: '#06d6a0' },
];

const demoAccounts = [
  { platform: 'TikTok', icon: '🎵', followers: '1.2M', status: 'connected' },
  { platform: 'Instagram', icon: '📸', followers: '876K', status: 'connected' },
  { platform: 'YouTube', icon: '▶️', followers: '340K', status: 'connected' },
  { platform: 'Twitter', icon: '🐦', followers: '92K', status: 'warning' },
];

const demoQueue = [
  { title: 'Summer Vlog — BTS', time: 'Today 9:00 AM', status: 'live', platform: 'TikTok, IG' },
  { title: 'Tech Unboxing Review', time: 'Today 2:30 PM', status: 'scheduled', platform: 'YouTube' },
  { title: 'Day In My Life #2', time: 'Tomorrow 8:00 PM', status: 'scheduled', platform: 'All' },
];

const trendingHashtags = [
  { tag: '#viral', virality: 95, type: 'hot' },
  { tag: '#fyp', virality: 92, type: 'hot' },
  { tag: '#reels', virality: 88, type: 'hot' },
  { tag: '#trending2026', virality: 85, type: 'trending' },
  { tag: '#contentcreator', virality: 78, type: 'normal' },
];

export default function Dashboard() {
  const router = useRouter();
  const [activeNav, setActiveNav] = useState('dashboard');
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('vortex_token');
    router.push('/');
  };

  return (
    <div className="flex min-h-screen" style={{ background: '#020408' }}>
      {/* Sidebar */}
      <aside 
        className="w-[72px] lg:w-[240px] min-h-screen flex flex-col items-center py-6 gap-2 sticky top-0 h-screen"
        style={{ 
          background: 'linear-gradient(180deg, rgba(0,245,255,0.05) 0%, rgba(131,56,236,0.05) 100%)',
          borderRight: '1px solid rgba(0,245,255,0.12)'
        }}
      >
        <Link href="/dashboard">
          <motion.div 
            className="w-[42px] h-[42px] bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center font-bold text-sm text-black mb-6"
            style={{ boxShadow: '0 0 20px rgba(0,245,255,0.4)' }}
            whileHover={{ scale: 1.05 }}
          >
            VX
          </motion.div>
        </Link>

        <nav className="flex flex-col gap-2 w-full px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <Link key={item.id} href={item.href}>
                <motion.button
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all border relative ${
                    isActive ? 'bg-cyan-500/10 border-cyan-500/30' : 'border-transparent hover:bg-white/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} className={isActive ? 'text-cyan-400' : 'text-gray-500'} />
                  <span className={`hidden lg:block text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-500'}`}>
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="absolute right-[-8px] w-[3px] h-6 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400" />
                  )}
                </motion.button>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-col gap-2 w-full px-3">
          <Link href="/dashboard/settings">
            <motion.button
              className="w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer border border-transparent hover:bg-white/5"
              whileHover={{ scale: 1.05 }}
            >
              <Settings size={20} className="text-gray-500" />
              <span className="hidden lg:block text-sm text-gray-500">Settings</span>
            </motion.button>
          </Link>
          
          <motion.button
            onClick={handleLogout}
            className="w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer border border-transparent hover:bg-white/5"
            whileHover={{ scale: 1.05 }}
          >
            <LogOut size={20} className="text-gray-500" />
            <span className="hidden lg:block text-sm text-gray-500">Logout</span>
          </motion.button>
          
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 border-2 border-cyan-500/30" />
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header 
          className="h-20 px-8 flex items-center justify-between border-b"
          style={{ 
            borderColor: 'rgba(0,245,255,0.12)',
            background: 'rgba(2,4,8,0.8)'
          }}
        >
          <div>
            <div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div>
            <h1 className="text-xl font-bold text-white mt-1">Social Intelligence Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-2">
              <Zap size={16} className="text-purple-400" />
              <span className="text-xs text-purple-400">AI ENGINE ACTIVE</span>
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            </div>

            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-bounce" />
              <span className="text-xs text-green-400">4 Accounts Live</span>
            </div>

            <Link href="/dashboard/publish">
              <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-semibold hover:bg-cyan-500/20 transition-colors flex items-center gap-2">
                <Plus size={16} />
                Connect
              </button>
            </Link>

            <Link href="/dashboard/publish">
              <button 
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 text-black text-sm font-bold flex items-center gap-2"
                style={{ boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}
              >
                <Zap size={16} />
                Quick Publish
              </button>
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {demoStats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative overflow-hidden rounded-2xl p-6"
                style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}
              >
                <div 
                  className="absolute top-0 left-0 right-0 h-[2px]"
                  style={{ background: `linear-gradient(90deg, ${stat.color}, transparent)` }}
                />
                <stat.icon size={24} style={{ color: stat.color, marginBottom: '1rem' }} />
                <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{stat.label}</div>
                <div className="text-2xl font-bold" style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}50` }}>
                  {stat.value}
                </div>
                <div className={`inline-flex items-center gap-1 text-xs font-semibold mt-2 ${
                  stat.delta >= 0 ? 'text-green-400' : 'text-pink-400'
                }`}>
                  {stat.delta >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {stat.delta >= 0 ? '▲' : '▼'} {Math.abs(stat.delta)}%
                </div>
              </motion.div>
            ))}
          </div>

          {/* Middle Row */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-5 mb-8">
            {/* Chart */}
            <div className="rounded-2xl p-7" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase">Performance Overview</h3>
                <div className="flex gap-2">
                  <button className="text-xs px-3 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">30D</button>
                  <button className="text-xs px-3 py-1 rounded-md text-gray-500 hover:text-white">90D</button>
                  <button className="text-xs px-3 py-1 rounded-md text-gray-500 hover:text-white">1Y</button>
                </div>
              </div>
              <div className="flex items-end gap-1 h-[200px]">
                {[55,70,45,80,65,90,75,60,85,50,95,70,88,60,75,65,80,90,55,70,45,80,65,90,75,60,85,50,95,70].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.02 }}
                    className="flex-1 rounded-t"
                    style={{ 
                      background: 'linear-gradient(180deg, #00f5ff 0%, rgba(0,245,255,0.2) 100%)',
                      boxShadow: '0 -4px 15px rgba(0,245,255,0.4)'
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quick Publish */}
            <div className="rounded-2xl p-7 flex flex-col gap-4" style={{ background: 'linear-gradient(145deg, #0a0f1a, #0f1628)', border: '1px solid rgba(0,245,255,0.12)' }}>
              <h3 className="text-sm font-bold tracking-widest text-white uppercase flex items-center gap-2">
                <Rocket size={16} className="text-cyan-400" />
                Smart Publish
              </h3>

              <Link href="/dashboard/publish">
                <div 
                  className="border-2 border-dashed border-cyan-500/20 rounded-xl p-7 text-center cursor-pointer"
                  style={{ background: 'rgba(0,245,255,0.02)' }}
                >
                  <div className="text-3xl mb-2">📁</div>
                  <div className="text-sm text-gray-400">Drop folder or video file</div>
                  <div className="text-xs text-gray-600 mt-1">MP4 · MOV · up to 4GB</div>
                </div>
              </Link>

              <div className="flex gap-2">
                {['9:00', '14:30', '20:00'].map((time, i) => (
                  <button
                    key={i}
                    className={`flex-1 p-2.5 rounded-xl text-center text-sm ${i === 0 ? 'bg-cyan-500/15 border border-cyan-500' : 'bg-cyan-500/5 border border-cyan-500/20'}`}
                  >
                    <div className="font-bold text-white">{time}</div>
                    <div className="text-[9px] text-gray-500">PEAK {String.fromCharCode(65 + i)}</div>
                  </button>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <div className="text-xs text-purple-400 mb-2">🔥 AI HASHTAGS</div>
                <div className="flex flex-wrap gap-1">
                  {trendingHashtags.map((tag, i) => (
                    <span key={i} className="px-2 py-1 rounded-md text-xs bg-purple-500/20 text-purple-300">
                      {tag.tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link href="/dashboard/publish">
                <button 
                  className="w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #00f5ff, #8338ec)', color: '#000' }}
                >
                  <Zap size={16} />
                  PUBLISH NOW
                </button>
              </Link>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {/* Accounts */}
            <div className="rounded-2xl p-7" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase">Connected Accounts</h3>
                <Link href="/dashboard/publish">
                  <button className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    + Add
                  </button>
                </Link>
              </div>
              {demoAccounts.map((acc, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-black/30 flex items-center justify-center text-lg">
                    {acc.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{acc.platform}</div>
                    <div className="text-xs text-gray-500">{acc.followers} followers</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${acc.status === 'connected' ? 'bg-green-400 shadow-lg shadow-green-400' : 'bg-yellow-400'}`} />
                </div>
              ))}
            </div>

            {/* Queue */}
            <div className="rounded-2xl p-7" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase">Publish Queue</h3>
                <Link href="/dashboard/calendar">
                  <span className="text-xs px-2 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                    3 SCHEDULED
                  </span>
                </Link>
              </div>
              {demoQueue.map((q, i) => (
                <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-purple-500/5 mb-2">
                  <div className="w-11 h-8 rounded-md bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm">🎬</div>
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-gray-200 truncate">{q.title}</div>
                    <div className="text-[10px] text-gray-500">{q.time} · {q.platform}</div>
                  </div>
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${
                    q.status === 'live' ? 'bg-pink-500/20 text-pink-400' : 'bg-cyan-500/20 text-cyan-400'
                  }`}>
                    {q.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>

            {/* AI Predictor */}
            <div className="rounded-2xl p-7 flex flex-col gap-4" style={{ background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))', border: '1px solid rgba(131,56,236,0.3)' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold tracking-widest text-white uppercase">AI Viral Predictor</h3>
                <span className="text-[9px] px-2 py-1 rounded-lg bg-purple-500/30 text-purple-400">LIVE</span>
              </div>

              <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-center">
                <div className="text-[10px] text-green-400 uppercase tracking-wider mb-1">🏆 Best Time Today</div>
                <div className="text-2xl font-bold text-white">8:47 PM</div>
                <div className="text-xs text-gray-500">+340K reach on TikTok</div>
              </div>

              {['Viral Potential', 'Estimated Reach', 'Engagement'].map((label, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[11px] text-gray-500 uppercase tracking-wider mb-1">
                    <span>{label}</span>
                    <span className="text-white">{[92, 78, 85][i]}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${[92, 78, 85][i]}%` }}
                      className="h-full rounded-full"
                      style={{ 
                        background: i === 0 ? 'linear-gradient(90deg, #8338ec, #ff006e)' : i === 1 ? 'linear-gradient(90deg, #00f5ff, #06d6a0)' : 'linear-gradient(90deg, #ffbe0b, #ff006e)'
                      }}
                    />
                  </div>
                </div>
              ))}

              <div className="p-3 rounded-xl bg-pink-500/10 border border-pink-500/20 text-xs text-pink-300">
                💡 Hook in first 2s + 7-9 trending tags = 3× better performance
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
