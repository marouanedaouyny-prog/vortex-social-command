'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, Plus, Zap, TrendingUp, TrendingDown, Users, Eye, Heart, DollarSign } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const performanceData = [
  { name: 'Jan', views: 4000, engagement: 2400 },
  { name: 'Feb', views: 3000, engagement: 1398 },
  { name: 'Mar', views: 5000, engagement: 2800 },
  { name: 'Apr', views: 2780, engagement: 1908 },
  { name: 'May', views: 3890, engagement: 2800 },
  { name: 'Jun', views: 4390, engagement: 3800 },
];

const audienceData = [
  { name: '18-24', value: 35, color: '#00f5ff' },
  { name: '25-34', value: 40, color: '#8338ec' },
  { name: '35-44', value: 15, color: '#ff006e' },
  { name: '45+', value: 10, color: '#06d6a0' },
];

const topPosts = [
  { title: 'Summer Vlog Gone Wrong', platform: 'tiktok', views: '1.2M', likes: '185K' },
  { title: 'Morning Routine 2026', platform: 'instagram', views: '890K', likes: '142K' },
  { title: 'Tech Unboxing Special', platform: 'youtube', views: '567K', likes: '89K' },
];

export default function AnalyticsPage() {
  const [activeNav] = useState('analytics');

  return (
    <div className="flex min-h-screen" style={{ background: '#020408' }}>
      <aside className="w-[72px] lg:w-[240px] min-h-screen flex flex-col items-center py-6 gap-2 sticky top-0 h-screen" style={{ background: 'linear-gradient(180deg, rgba(0,245,255,0.05) 0%, rgba(131,56,236,0.05) 100%)', borderRight: '1px solid rgba(0,245,255,0.12)' }}>
        <Link href="/dashboard"><div className="w-[42px] h-[42px] bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center font-bold text-sm text-black mb-6" style={{ boxShadow: '0 0 20px rgba(0,245,255,0.4)' }}>VX</div></Link>
        <nav className="flex flex-col gap-2 w-full px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <Link key={item.id} href={item.href}>
                <motion.button className={`w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all border relative ${isActive ? 'bg-cyan-500/10 border-cyan-500/30' : 'border-transparent hover:bg-white/5'}`} whileHover={{ scale: 1.05 }}>
                  <Icon size={20} className={isActive ? 'text-cyan-400' : 'text-gray-500'} />
                  <span className={`hidden lg:block text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-500'}`}>{item.label}</span>
                </motion.button>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto flex flex-col gap-2 w-full px-3">
          <Link href="/dashboard/settings"><motion.button className="w-full h-11 rounded-xl flex items-center justify-center gap-3 border border-transparent hover:bg-white/5" whileHover={{ scale: 1.05 }}><Settings size={20} className="text-gray-500" /><span className="hidden lg:block text-sm text-gray-500">Settings</span></motion.button></Link>
          <motion.button onClick={() => window.location.href = '/'} className="w-full h-11 rounded-xl flex items-center justify-center gap-3 border border-transparent hover:bg-white/5" whileHover={{ scale: 1.05 }}><LogOut size={20} className="text-gray-500" /><span className="hidden lg:block text-sm text-gray-500">Logout</span></motion.button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 border-2 border-cyan-500/30" />
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 px-8 flex items-center justify-between border-b" style={{ borderColor: 'rgba(0,245,255,0.12)', background: 'rgba(2,4,8,0.8)' }}>
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Analytics</h1></div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-2"><Zap size={16} className="text-purple-400" /><span className="text-xs text-purple-400">AI ENGINE ACTIVE</span><span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" /></div>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
            {[{ icon: Eye, label: 'Total Views', value: '2.4M', change: 18.4 }, { icon: Users, label: 'Followers', value: '2.5M', change: 8.2 }, { icon: Heart, label: 'Engagement', value: '847K', change: -3.1 }, { icon: DollarSign, label: 'Revenue', value: '$12.4K', change: 24.6 }].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-2xl p-5" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center justify-between mb-3"><stat.icon size={20} className="text-cyan-400" /><span className={`flex items-center gap-1 text-xs font-semibold ${stat.change >= 0 ? 'text-green-400' : 'text-pink-400'}`}>{stat.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{Math.abs(stat.change)}%</span></div>
                <div className="text-xs text-gray-500 uppercase">{stat.label}</div>
                <div className="text-2xl font-bold text-white mt-1">{stat.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Chart */}
          <div className="rounded-2xl p-7 mb-8" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
            <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">Performance Trends</h3>
            <div className="flex items-end gap-2 h-[250px]">
              {performanceData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex gap-1 h-[200px] items-end">
                    <motion.div initial={{ height: 0 }} animate={{ height: `${(d.views / 5000) * 100}%` }} transition={{ delay: i * 0.1 }} className="flex-1 rounded-t bg-cyan-400/50" style={{ boxShadow: '0 -4px 15px rgba(0,245,255,0.3)' }} />
                    <motion.div initial={{ height: 0 }} animate={{ height: `${(d.engagement / 5000) * 100}%` }} transition={{ delay: i * 0.1 + 0.05 }} className="flex-1 rounded-t bg-purple-400/50" />
                  </div>
                  <div className="text-xs text-gray-500">{d.name}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-6 mt-4 justify-center">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-cyan-400" /><span className="text-xs text-gray-500">Views</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-purple-400" /><span className="text-xs text-gray-500">Engagement</span></div>
            </div>
          </div>

          {/* Bottom */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">Top Performing Posts</h3>
              {topPosts.map((post, i) => (
                <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center text-lg">🎬</div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">{post.title}</div>
                    <div className="text-xs text-gray-500 capitalize">{post.platform}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-cyan-400">{post.views}</div>
                    <div className="text-xs text-gray-500">{post.likes} likes</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-6">Audience Age</h3>
              {audienceData.map((d, i) => (
                <div key={i} className="flex items-center gap-4 mb-3">
                  <div className="w-12 text-xs text-gray-500">{d.name}</div>
                  <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${d.value}%` }} transition={{ delay: i * 0.1 }} className="h-full rounded-full" style={{ background: d.color }} />
                  </div>
                  <div className="w-10 text-right text-xs font-bold" style={{ color: d.color }}>{d.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
