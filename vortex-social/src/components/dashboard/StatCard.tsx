'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  icon: string;
  label: string;
  value: string;
  delta: number;
  deltaLabel: string;
  color: 'cyan' | 'pink' | 'yellow' | 'green';
  index?: number;
}

const colorMap = {
  cyan: {
    accent: 'var(--neon-cyan)',
    gradient: 'from-[var(--neon-cyan)] to-transparent',
    shadow: 'rgba(0,245,255,0.5)',
    bg: 'rgba(0,245,255,0.12)',
  },
  pink: {
    accent: 'var(--neon-pink)',
    gradient: 'from-[var(--neon-pink)] to-transparent',
    shadow: 'rgba(255,0,110,0.5)',
    bg: 'rgba(255,0,110,0.12)',
  },
  yellow: {
    accent: 'var(--neon-yellow)',
    gradient: 'from-[var(--neon-yellow)] to-transparent',
    shadow: 'rgba(255,190,11,0.5)',
    bg: 'rgba(255,190,11,0.12)',
  },
  green: {
    accent: 'var(--neon-green)',
    gradient: 'from-[var(--neon-green)] to-transparent',
    shadow: 'rgba(6,214,160,0.5)',
    bg: 'rgba(6,214,160,0.12)',
  },
};

export default function StatCard({ icon, label, value, delta, deltaLabel, color, index = 0 }: StatCardProps) {
  const colors = colorMap[color];
  const isPositive = delta >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl p-6 cursor-pointer"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-border)',
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        e.currentTarget.style.transform = `perspective(600px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
      }}
    >
      <div 
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
        style={{ background: `linear-gradient(90deg, ${colors.accent}, transparent)` }}
      />
      
      <div 
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at top left, ${colors.bg} 0%, transparent 60%)`,
        }}
      />

      <div 
        className="w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-4"
        style={{ 
          background: colors.bg,
          boxShadow: `0 0 15px ${colors.bg}`,
        }}
      >
        {icon}
      </div>

      <div 
        className="text-xs tracking-[2px] uppercase font-['Space_Mono']"
        style={{ color: '#4a6080' }}
      >
        {label}
      </div>

      <div 
        className="text-[28px] font-['Orbitron'] font-bold mt-1"
        style={{ 
          color: colors.accent,
          textShadow: `0 0 20px ${colors.shadow}`,
        }}
      >
        {value}
      </div>

      <div 
        className={`inline-flex items-center gap-1 text-xs font-semibold mt-2 px-2.5 py-1 rounded-full ${
          isPositive ? 'bg-[rgba(6,214,160,0.1)]' : 'bg-[rgba(255,0,110,0.1)]'
        }`}
        style={{ color: isPositive ? 'var(--neon-green)' : 'var(--neon-pink)' }}
      >
        {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {isPositive ? '▲' : '▼'} {Math.abs(delta)}% {deltaLabel}
      </div>
    </motion.div>
  );
}
