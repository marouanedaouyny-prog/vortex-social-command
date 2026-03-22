'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useStore } from '@/store';

const platformColors: Record<string, string> = {
  tiktok: 'var(--neon-cyan)',
  instagram: 'var(--neon-pink)',
  youtube: 'var(--neon-yellow)',
  twitter: 'var(--neon-green)',
  all: 'var(--neon-purple)',
};

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function ContentCalendar() {
  const { scheduledPosts } = useStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week'>('month');

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    const days: (number | null)[] = [];
    for (let i = 0; i < startingDay; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const getPostsForDay = (day: number | null) => {
    if (!day) return [];
    return scheduledPosts.filter(post => {
      const postDate = new Date(post.scheduledAt);
      return postDate.getDate() === day && 
             postDate.getMonth() === currentDate.getMonth() &&
             postDate.getFullYear() === currentDate.getFullYear();
    });
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-6"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-border)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
            Content Calendar
          </h3>
          <div className="flex gap-1">
            {['month', 'week'].map((v) => (
              <button
                key={v}
                onClick={() => setView(v as 'month' | 'week')}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                  view === v 
                    ? 'bg-[rgba(0,245,255,0.15)] text-[var(--neon-cyan)] border border-[rgba(0,245,255,0.3)]' 
                    : 'text-[#4a6080] hover:text-white'
                }`}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 rounded-lg hover:bg-[rgba(0,245,255,0.05)] text-[#4a6080] hover:text-[var(--neon-cyan)] transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-semibold text-white min-w-[140px] text-center">
              {monthYear}
            </span>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 rounded-lg hover:bg-[rgba(0,245,255,0.05)] text-[#4a6080] hover:text-[var(--neon-cyan)] transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <motion.button
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-purple)] text-black text-xs font-bold"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Plus size={14} />
            New Post
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="text-center text-[10px] tracking-widest text-[#4a6080] font-['Space_Mono'] py-2"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => {
          const posts = getPostsForDay(day);
          const isToday = day === new Date().getDate() && 
                         currentDate.getMonth() === new Date().getMonth() &&
                         currentDate.getFullYear() === new Date().getFullYear();

          return (
            <motion.div
              key={idx}
              className={`
                min-h-[100px] p-2 rounded-xl border transition-all cursor-pointer
                ${day === null ? 'border-transparent' : 'border-[rgba(255,255,255,0.02)]'}
                ${isToday ? 'bg-[rgba(0,245,255,0.05)] border-[rgba(0,245,255,0.2)]' : 'hover:bg-[rgba(255,255,255,0.02)]'}
              `}
              whileHover={{ scale: 1.02 }}
            >
              {day && (
                <>
                  <div className={`text-xs font-semibold mb-1 ${
                    isToday ? 'text-[var(--neon-cyan)]' : 'text-[#4a6080]'
                  }`}>
                    {day}
                  </div>
                  <div className="flex flex-col gap-1">
                    {posts.map((post) => (
                      <motion.div
                        key={post.id}
                        className="px-2 py-1 rounded-md text-[10px] font-semibold truncate"
                        style={{
                          background: `${platformColors[post.platform.split(',')[0]]}20`,
                          color: platformColors[post.platform.split(',')[0]],
                          borderLeft: `2px solid ${platformColors[post.platform.split(',')[0]]}`,
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {post.title}
                      </motion.div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-center gap-6 mt-6 pt-4 border-t border-[var(--dark-border)]">
        {Object.entries(platformColors).map(([platform, color]) => (
          <div key={platform} className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ background: color }}
            />
            <span className="text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase">
              {platform}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
