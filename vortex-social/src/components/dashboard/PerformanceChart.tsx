'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { day: 'M', tiktok: 55, instagram: 30 },
  { day: 'T', tiktok: 70, instagram: 45 },
  { day: 'W', tiktok: 45, instagram: 60 },
  { day: 'T', tiktok: 80, instagram: 35 },
  { day: 'F', tiktok: 65, instagram: 55 },
  { day: 'S', tiktok: 90, instagram: 40 },
  { day: 'S', tiktok: 75, instagram: 65 },
  { day: 'M', tiktok: 60, instagram: 50 },
  { day: 'T', tiktok: 85, instagram: 45 },
  { day: 'W', tiktok: 50, instagram: 70 },
  { day: 'T', tiktok: 95, instagram: 40 },
  { day: 'F', tiktok: 70, instagram: 60 },
  { day: 'S', tiktok: 88, instagram: 45 },
  { day: 'S', tiktok: 60, instagram: 80 },
];

const platforms = [
  { id: 'tiktok', name: 'TikTok', color: 'var(--neon-cyan)', active: true },
  { id: 'instagram', name: 'Instagram', color: 'var(--neon-pink)', active: true },
  { name: 'YouTube', color: 'var(--neon-yellow)', active: false },
];

export default function PerformanceChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl p-7"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-border)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
          Performance Overview
        </h3>
        <div className="flex items-center gap-3">
          <span className="text-xs font-['Space_Mono'] px-3 py-1 rounded-md bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.2)] text-[var(--neon-cyan)]">
            LAST 30 DAYS
          </span>
          <select 
            className="bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.15)] rounded-lg px-3 py-1.5 text-xs text-[var(--neon-cyan)] font-['Space_Mono'] outline-none cursor-pointer"
            style={{ color: 'var(--neon-cyan)' }}
          >
            <option>All Platforms</option>
            <option>TikTok</option>
            <option>Instagram</option>
            <option>YouTube</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 mb-4">
        {platforms.map((platform) => (
          <button
            key={platform.name}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all
              ${platform.active 
                ? 'border' 
                : 'border-transparent opacity-50 hover:opacity-80'
              }
            `}
            style={{
              background: platform.active ? `${platform.color}15` : 'transparent',
              borderColor: platform.active ? `${platform.color}50` : 'transparent',
              color: platform.active ? platform.color : '#4a6080',
            }}
          >
            <span 
              className="w-2 h-2 rounded-full" 
              style={{ background: platform.color }}
            />
            {platform.name.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4}>
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#2a4060', fontSize: 11, fontFamily: 'Space Mono' }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                background: '#0a0f1a',
                border: '1px solid #0d1f3c',
                borderRadius: 8,
                fontFamily: 'Space Mono',
                fontSize: 11,
              }}
              labelStyle={{ color: '#fff' }}
            />
            <Bar 
              dataKey="tiktok" 
              fill="url(#gradient1)" 
              radius={[4, 4, 0, 0]}
              maxBarSize={30}
            />
            <Bar 
              dataKey="instagram" 
              fill="url(#gradient2)" 
              radius={[4, 4, 0, 0]}
              maxBarSize={30}
            />
            <defs>
              <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-cyan)" />
                <stop offset="100%" stopColor="rgba(0,245,255,0.2)" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--neon-purple)" />
                <stop offset="100%" stopColor="rgba(131,56,236,0.2)" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
