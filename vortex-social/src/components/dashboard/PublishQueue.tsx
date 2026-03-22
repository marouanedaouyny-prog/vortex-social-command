'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';

const statusStyles = {
  live: 'bg-[rgba(255,0,110,0.12)] text-[var(--neon-pink)] border-[rgba(255,0,110,0.3)] animate-pulse',
  scheduled: 'bg-[rgba(0,245,255,0.12)] text-[var(--neon-cyan)] border-[rgba(0,245,255,0.2)]',
  published: 'bg-[rgba(6,214,160,0.1)] text-[var(--neon-green)] border-[rgba(6,214,160,0.2)]',
  failed: 'bg-[rgba(255,0,110,0.12)] text-[var(--neon-pink)] border-[rgba(255,0,110,0.3)]',
};

const statusLabels = {
  live: 'LIVE',
  scheduled: 'SCHED',
  published: 'DONE',
  failed: 'FAILED',
};

export default function PublishQueue() {
  const { scheduledPosts } = useStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="rounded-2xl p-7"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-border)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
          Publish Queue
        </h3>
        <span className="text-xs font-['Space_Mono'] px-2.5 py-1 rounded-md bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.2)] text-[var(--neon-cyan)]">
          {scheduledPosts.filter(p => p.status === 'scheduled').length} SCHEDULED
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {scheduledPosts.map((post, idx) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="flex items-center gap-3 p-2.5 rounded-xl cursor-pointer transition-all hover:bg-[rgba(131,56,236,0.06)] hover:border-[rgba(131,56,236,0.15)] border border-transparent"
          >
            <div 
              className="w-11 h-8 rounded-md flex items-center justify-center text-lg flex-shrink-0 overflow-hidden relative"
              style={{
                background: `linear-gradient(135deg, ${idx === 0 ? 'var(--neon-purple),var(--neon-pink)' : idx === 1 ? 'var(--neon-cyan),var(--neon-green)' : idx === 2 ? 'var(--neon-yellow),#ff6b35' : 'var(--neon-green),var(--neon-cyan)'})`,
              }}
            >
              {idx === 0 ? '🎬' : idx === 1 ? '🎥' : idx === 2 ? '🎞️' : '📱'}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold text-[#c8e0f4] truncate">
                {post.title}
              </div>
              <div className="text-[10px] text-[#4a6080] font-['Space_Mono'] mt-0.5">
                {post.status === 'published' ? 'Yesterday · Done ✓' : `Today · ${idx === 0 ? '9:00 AM' : '2:30 PM'} · ${post.platform}`}
              </div>
            </div>

            <span className={`px-2 py-1 rounded-md text-[10px] font-bold flex-shrink-0 border ${statusStyles[post.status as keyof typeof statusStyles]}`}>
              {statusLabels[post.status as keyof typeof statusLabels]}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
