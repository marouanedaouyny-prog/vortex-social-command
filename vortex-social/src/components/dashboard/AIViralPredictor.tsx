'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';

export default function AIViralPredictor() {
  const { aiScore } = useStore();

  const meters = [
    { label: 'Viral Potential', value: aiScore.viralPotential, color: 'from-[var(--neon-purple)] to-[var(--neon-pink)]' },
    { label: 'Estimated Reach', value: aiScore.estimatedReach, color: 'from-[var(--neon-cyan)] to-[var(--neon-green)]' },
    { label: 'Engagement Rate', value: aiScore.engagementRate, color: 'from-[var(--neon-yellow)] to-[var(--neon-pink)]' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.7 }}
      className="rounded-2xl p-7 flex flex-col gap-5 relative overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))',
        border: '1px solid rgba(131,56,236,0.3)',
      }}
    >
      <div 
        className="absolute right-[-10px] top-[-15px] pointer-events-none"
        style={{
          fontFamily: 'Orbitron',
          fontSize: '80px',
          fontWeight: 900,
          color: 'rgba(131,56,236,0.07)',
        }}
      >
        AI
      </div>

      <div className="flex items-center justify-between">
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
          AI Viral Predictor
        </h3>
        <div className="flex items-center gap-2 text-[9px] font-['Space_Mono'] bg-[rgba(131,56,236,0.2)] border border-[rgba(131,56,236,0.4)] px-2 py-1 rounded-lg text-[var(--neon-purple)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--neon-purple)] animate-pulse" />
          LIVE
        </div>
      </div>

      <div 
        className="rounded-xl p-3.5 text-center"
        style={{
          background: 'rgba(6,214,160,0.08)',
          border: '1px solid rgba(6,214,160,0.2)',
        }}
      >
        <div className="text-[10px] tracking-[2px] text-[var(--neon-green)] font-['Space_Mono'] uppercase mb-1">
          🏆 Best Time to Post Today
        </div>
        <div className="text-2xl font-['Orbitron'] font-bold text-white">
          8:47 PM
        </div>
        <div className="text-xs text-[#4a6080] mt-1">
          Predicted reach: <span className="glow-cyan">+340K</span> on TikTok
        </div>
      </div>

      {meters.map((meter, idx) => (
        <div key={idx}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] tracking-[2px] text-[#4a6080] font-['Space_Mono'] uppercase">
              {meter.label}
            </span>
            <span className="text-[13px] font-['Orbitron'] text-white">
              {meter.value}%
            </span>
          </div>
          <div className="h-2 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${meter.value}%` }}
              transition={{ duration: 1, delay: 0.5 + idx * 0.2 }}
              className="h-full rounded-full"
              style={{
                background: `linear-gradient(90deg, ${meter.color})`,
                boxShadow: meter.label === 'Viral Potential' 
                  ? '0 0 10px rgba(255,0,110,0.5)' 
                  : meter.label === 'Estimated Reach'
                  ? '0 0 10px rgba(0,245,255,0.5)'
                  : '0 0 10px rgba(255,190,11,0.5)',
              }}
            />
          </div>
        </div>
      ))}

      <div 
        className="rounded-xl p-3 text-xs"
        style={{
          background: 'rgba(255,0,110,0.08)',
          border: '1px solid rgba(255,0,110,0.2)',
          color: '#ff79a8',
        }}
      >
        <strong style={{ color: 'var(--neon-pink)' }}>🔥 AI TIP:</strong> Videos with hooks in first 2s + 7–9 trending tags post at 8–9 PM perform 3× better this week.
      </div>
    </motion.div>
  );
}
