'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store';

const platformIcons: Record<string, string> = {
  tiktok: '🎵',
  instagram: '📸',
  youtube: '▶️',
  twitter: '🐦',
  facebook: '📘',
};

const platformGradients: Record<string, string> = {
  tiktok: 'rgba(0,0,0,0.3)',
  instagram: 'linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)',
  youtube: 'rgba(255,0,0,0.15)',
  twitter: 'rgba(29,161,242,0.15)',
  facebook: 'rgba(24,119,242,0.15)',
};

const platformNames: Record<string, string> = {
  tiktok: 'TikTok',
  instagram: 'Instagram',
  youtube: 'YouTube',
  twitter: 'X / Twitter',
  facebook: 'Facebook',
};

export default function ConnectedAccounts() {
  const { accounts } = useStore();

  const formatFollowers = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}K`;
    return num.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="rounded-2xl p-7"
      style={{
        background: 'var(--dark-card)',
        border: '1px solid var(--dark-border)',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
          Connected Accounts
        </h3>
        <motion.button
          className="text-xs px-3.5 py-1.5 rounded-lg bg-[rgba(0,245,255,0.04)] border border-[rgba(0,245,255,0.12)] text-[var(--neon-cyan)] hover:bg-[rgba(0,245,255,0.08)] transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          + Add
        </motion.button>
      </div>

      <div className="flex flex-col gap-2">
        {accounts.map((account, idx) => (
          <motion.div
            key={account.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * idx }}
            className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:bg-[rgba(0,245,255,0.04)] hover:border-[rgba(0,245,255,0.1)] border border-transparent"
          >
            <div 
              className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
              style={{ 
                background: platformGradients[account.platform],
                fontSize: account.platform === 'instagram' ? '16px' : '20px',
              }}
            >
              {platformIcons[account.platform]}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-white">
                {platformNames[account.platform]}
              </div>
              <div className="text-xs text-[#4a6080] font-['Space_Mono'] truncate">
                {account.username}
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs font-['Orbitron'] text-[var(--neon-cyan)]">
                {formatFollowers(account.followers)}
              </div>
              <div className="text-[9px] text-[#2a4060] font-['Space_Mono']">
                followers
              </div>
            </div>

            <div className="relative">
              <div 
                className={`w-2 h-2 rounded-full ${
                  account.status === 'connected' 
                    ? 'bg-[var(--neon-green)]' 
                    : account.status === 'rate-limited'
                    ? 'bg-[var(--neon-yellow)]'
                    : 'bg-[var(--neon-pink)]'
                }`}
                style={{
                  boxShadow: account.status === 'connected' 
                    ? '0 0 6px var(--neon-green)' 
                    : '0 0 6px var(--neon-yellow)',
                }}
              />
              {account.status === 'connected' && (
                <span className="absolute inset-0 rounded-full bg-[var(--neon-green)] animate-ping opacity-75" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
