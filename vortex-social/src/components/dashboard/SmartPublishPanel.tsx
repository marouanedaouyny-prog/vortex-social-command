'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Folder, FileVideo, Sparkles, Clock, Send, Rocket } from 'lucide-react';
import { useStore } from '@/store';

export default function SmartPublishPanel() {
  const { hashtags } = useStore();
  const [selectedTime, setSelectedTime] = useState(0);
  
  const optimalTimes = [
    { time: '9:00', label: 'PEAK A' },
    { time: '14:30', label: 'PEAK B' },
    { time: '20:00', label: 'PEAK C' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-2xl p-7 flex flex-col gap-4"
      style={{
        background: 'linear-gradient(145deg, #0a0f1a, #0f1628)',
        border: '1px solid var(--glass-border)',
      }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase flex items-center gap-2">
          <Rocket size={16} className="text-[var(--neon-cyan)]" />
          Smart Publish
        </h3>
        <div className="flex items-center gap-2 text-xs font-['Space_Mono'] bg-[rgba(131,56,236,0.1)] border border-[rgba(131,56,236,0.3)] px-2.5 py-1 rounded-lg text-[var(--neon-purple)]">
          <Sparkles size={12} />
          AI-POWERED
        </div>
      </div>

      <motion.div
        className="border-2 border-dashed border-[rgba(0,245,255,0.2)] rounded-xl p-7 text-center cursor-pointer relative overflow-hidden"
        style={{ background: 'rgba(0,245,255,0.02)' }}
        whileHover={{ borderColor: 'rgba(0,245,255,0.5)' }}
        onHoverStart={() => {}}
      >
        <div 
          className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,245,255,0.05) 0%, transparent 70%)',
          }}
        />
        <div className="text-3xl mb-2 relative z-10">
          <Folder size={32} />
        </div>
        <div className="text-sm text-[#4a6080] font-['Space_Mono'] relative z-10">
          Drop folder or video file
        </div>
        <div className="text-xs text-[#253040] mt-1 relative z-10">
          MP4 · MOV · AVI · up to 4GB
        </div>
        <motion.button 
          className="mt-3 px-4 py-1.5 rounded-md text-xs bg-[rgba(0,245,255,0.1)] border border-[rgba(0,245,255,0.2)] text-[var(--neon-cyan)] font-['Space_Mono'] cursor-pointer"
          whileHover={{ scale: 1.02 }}
        >
          BROWSE FILES
        </motion.button>
      </motion.div>

      <div>
        <div className="text-[10px] tracking-[3px] text-[#2a4060] uppercase font-['Space_Mono'] mb-3">
          // AI OPTIMAL POST TIMES
        </div>
        <div className="flex gap-2.5">
          {optimalTimes.map((item, idx) => (
            <motion.button
              key={idx}
              onClick={() => setSelectedTime(idx)}
              className={`
                flex-1 p-2.5 rounded-xl text-center cursor-pointer transition-all font-['Space_Mono']
                ${selectedTime === idx 
                  ? 'bg-[rgba(0,245,255,0.15)] border border-[var(--neon-cyan)] shadow-[0_0_10px_rgba(0,245,255,0.2)]' 
                  : 'bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.15)]'
                }
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div 
                className="text-sm font-bold"
                style={{ color: selectedTime === idx ? 'var(--neon-cyan)' : '#fff' }}
              >
                {item.time}
              </div>
              <div className="text-[9px] text-[#4a6080] mt-0.5">{item.label}</div>
            </motion.button>
          ))}
        </div>
      </div>

      <div 
        className="rounded-xl p-3.5"
        style={{
          background: 'rgba(131,56,236,0.08)',
          border: '1px solid rgba(131,56,236,0.2)',
        }}
      >
        <div className="flex items-center gap-2 text-xs tracking-wide text-[var(--neon-purple)] font-['Space_Mono'] mb-2.5">
          <span>🔥</span>
          AI-SUGGESTED HASHTAGS
        </div>
        <div className="flex flex-wrap gap-1.5">
          {hashtags.map((tag, idx) => (
            <motion.span
              key={idx}
              className={`
                px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer transition-all
                ${tag.type === 'hot' 
                  ? 'bg-[rgba(255,0,110,0.15)] border border-[rgba(255,0,110,0.3)] text-[#ff79a8]' 
                  : tag.type === 'trending'
                  ? 'bg-[rgba(255,190,11,0.12)] border border-[rgba(255,190,11,0.3)] text-[#ffd460]'
                  : 'bg-[rgba(131,56,236,0.15)] border border-[rgba(131,56,236,0.3)] text-[#c084fc]'
                }
              `}
              whileHover={{ scale: 1.05 }}
            >
              {tag.tag}
            </motion.span>
          ))}
        </div>
      </div>

      <motion.button
        className="w-full py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.3)]"
        style={{
          background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
          color: '#000',
        }}
        whileHover={{ scale: 1.01, boxShadow: '0 0 35px rgba(0,245,255,0.6)' }}
        whileTap={{ scale: 0.98 }}
      >
        <Send size={16} />
        PUBLISH NOW — AUTO SCHEDULE
      </motion.button>
    </motion.div>
  );
}
