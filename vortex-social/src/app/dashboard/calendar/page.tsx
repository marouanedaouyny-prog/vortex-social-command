'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, ChevronLeft, ChevronRight, Plus, Play, Edit, Trash2 } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const scheduledPosts = [
  { id: 1, title: 'Summer Vlog — BTS', date: '2026-03-13', time: '09:00', platform: 'TikTok, IG', status: 'scheduled', color: '#00f5ff' },
  { id: 2, title: 'Tech Unboxing Review', date: '2026-03-13', time: '14:30', platform: 'YouTube', status: 'scheduled', color: '#ff0000' },
  { id: 3, title: 'Day In My Life #2', date: '2026-03-14', time: '20:00', platform: 'All', status: 'scheduled', color: '#8338ec' },
  { id: 4, title: 'Product Tutorial', date: '2026-03-15', time: '12:00', platform: 'Instagram', status: 'draft', color: '#ff006e' },
  { id: 5, title: 'Behind the Scenes', date: '2026-03-16', time: '18:00', platform: 'TikTok', status: 'scheduled', color: '#00f5ff' },
];

const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

export default function CalendarPage() {
  const [activeNav, setActiveNav] = useState('calendar');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 2, 13));
  const [selectedDate, setSelectedDate] = useState('2026-03-13');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const getPostsForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return scheduledPosts.filter(p => p.date === dateStr);
  };

  const selectedPosts = scheduledPosts.filter(p => p.date === selectedDate);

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
                <motion.button onClick={() => setActiveNav(item.id)} className={`w-full h-11 rounded-xl flex items-center justify-center gap-3 cursor-pointer transition-all border relative ${isActive ? 'bg-cyan-500/10 border-cyan-500/30' : 'border-transparent hover:bg-white/5'}`} whileHover={{ scale: 1.05 }}>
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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Content Calendar</h1></div>
          <Link href="/dashboard/publish">
            <button className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 text-black text-sm font-bold flex items-center gap-2" style={{ boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}>
              <Plus size={16} />
              New Post
            </button>
          </Link>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6">
            {/* Calendar */}
            <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <button onClick={prevMonth} className="p-2 rounded-lg hover:bg-white/5"><ChevronLeft size={20} className="text-cyan-400" /></button>
                  <h2 className="text-xl font-bold text-white">{monthNames[month]} {year}</h2>
                  <button onClick={nextMonth} className="p-2 rounded-lg hover:bg-white/5"><ChevronRight size={20} className="text-cyan-400" /></button>
                </div>
                <button onClick={() => setCurrentDate(new Date(2026, 2, 13))} className="text-xs px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">Today</button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="text-center text-xs text-gray-500 font-semibold py-2">{d}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-24 rounded-lg bg-black/20" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const posts = getPostsForDate(day);
                  const isSelected = selectedDate === dateStr;
                  const isToday = dateStr === '2026-03-13';

                  return (
                    <motion.button
                      key={day}
                      onClick={() => setSelectedDate(dateStr)}
                      className={`h-24 rounded-lg p-2 text-left transition-all relative ${isSelected ? 'bg-cyan-500/10 border border-cyan-500/30' : 'hover:bg-white/5 border border-transparent'}`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className={`text-sm font-semibold ${isToday ? 'text-cyan-400' : isSelected ? 'text-white' : 'text-gray-500'}`}>{day}</span>
                      {posts.length > 0 && (
                        <div className="mt-1 space-y-1">
                          {posts.slice(0, 2).map(p => (
                            <div key={p.id} className="h-1.5 rounded-full" style={{ background: p.color }} />
                          ))}
                          {posts.length > 2 && <div className="text-[10px] text-gray-500">+{posts.length - 2}</div>}
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Selected Day Details */}
            <div className="space-y-4">
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">Scheduled Posts</h3>
                <div className="text-lg font-bold text-white mb-1">{selectedDate}</div>
                <div className="text-xs text-gray-500 mb-4">{selectedPosts.length} posts scheduled</div>

                {selectedPosts.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar size={32} className="mx-auto mb-2 text-gray-600" />
                    <div className="text-sm text-gray-500">No posts scheduled</div>
                    <Link href="/dashboard/publish">
                      <button className="mt-3 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm">Schedule Post</button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedPosts.map(post => (
                      <div key={post.id} className="p-3 rounded-xl bg-black/30 border border-white/5 hover:border-cyan-500/20 transition-all">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full" style={{ background: post.color }} />
                          <span className="text-xs text-gray-400">{post.time}</span>
                          <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full ${post.status === 'scheduled' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                            {post.status.toUpperCase()}
                          </span>
                        </div>
                        <div className="text-sm font-semibold text-white">{post.title}</div>
                        <div className="text-xs text-gray-500 mt-1">{post.platform}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))', border: '1px solid rgba(131,56,236,0.3)' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">Best Times to Post</h3>
                <div className="space-y-2">
                  {[
                    { time: '8:47 PM', day: 'Today', reach: '+340K', platform: 'TikTok' },
                    { time: '2:30 PM', day: 'Today', reach: '+180K', platform: 'YouTube' },
                    { time: '9:00 AM', day: 'Tomorrow', reach: '+120K', platform: 'Instagram' },
                  ].map((slot, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                      <div>
                        <div className="text-sm font-bold text-white">{slot.time}</div>
                        <div className="text-xs text-gray-500">{slot.day} · {slot.platform}</div>
                      </div>
                      <div className="text-xs text-green-400 font-semibold">{slot.reach}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
