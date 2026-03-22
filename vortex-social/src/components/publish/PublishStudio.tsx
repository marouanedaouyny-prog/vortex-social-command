'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Image, Video, FileText, Sparkles, Clock, Send, Calendar, Hash, Eye, RefreshCw } from 'lucide-react';
import { useStore } from '@/store';

const platformSpecs = {
  tiktok: { maxDuration: 180, aspectRatio: '9:16', maxChars: 2200 },
  instagram: { maxDuration: 60, aspectRatio: '1:1 or 9:16', maxChars: 2200 },
  youtube: { maxDuration: 43200, aspectRatio: '16:9', maxChars: 5000 },
  twitter: { maxDuration: 140, aspectRatio: '16:9', maxChars: 280 },
  facebook: { maxDuration: 240, aspectRatio: '1:1 or 16:9', maxChars: 63206 },
};

const platforms = [
  { id: 'tiktok', name: 'TikTok', icon: '🎵', color: 'var(--neon-cyan)', connected: true },
  { id: 'instagram', name: 'Instagram', icon: '📸', color: 'var(--neon-pink)', connected: true },
  { id: 'youtube', name: 'YouTube', icon: '▶️', color: 'var(--neon-yellow)', connected: true },
  { id: 'twitter', name: 'X / Twitter', icon: '🐦', color: 'var(--neon-green)', connected: true },
  { id: 'facebook', name: 'Facebook', icon: '📘', color: 'var(--neon-blue)', connected: false },
];

export default function PublishStudio() {
  const { hashtags } = useStore();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['tiktok']);
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState<{ file: File; preview: string } | null>(null);
  const [scheduleType, setScheduleType] = useState<'now' | 'scheduled'>('now');
  const [scheduledTime, setScheduledTime] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const togglePlatform = (id: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
    );
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setMedia({ file, preview });
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const preview = URL.createObjectURL(file);
      setMedia({ file, preview });
    }
  };

  const removeHashtag = (tag: string) => {
    setCaption(prev => prev.replace(tag, ''));
  };

  const remainingChars = selectedPlatforms.length > 0 
    ? (platformSpecs[selectedPlatforms[0] as keyof typeof platformSpecs]?.maxChars || 2200) - caption.length
    : 2200;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-6">
      {/* Left Column - Editor */}
      <div className="space-y-6">
        {/* Platform Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-4">
            Select Platforms
          </h3>
          <div className="flex flex-wrap gap-3">
            {platforms.map((platform) => (
              <motion.button
                key={platform.id}
                onClick={() => platform.connected && togglePlatform(platform.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 rounded-xl border transition-all
                  ${selectedPlatforms.includes(platform.id) 
                    ? 'border-2' 
                    : platform.connected 
                    ? 'border border-[rgba(255,255,255,0.1)] hover:border-[rgba(255,255,255,0.2)]'
                    : 'border border-dashed border-[rgba(255,255,255,0.1)] opacity-50 cursor-not-allowed'
                  }
                `}
                style={{
                  background: selectedPlatforms.includes(platform.id) ? `${platform.color}15` : 'transparent',
                  borderColor: selectedPlatforms.includes(platform.id) ? platform.color : undefined,
                }}
                whileHover={platform.connected ? { scale: 1.02 } : {}}
                whileTap={platform.connected ? { scale: 0.98 } : {}}
              >
                <span className="text-lg">{platform.icon}</span>
                <span className="text-sm font-semibold" style={{ 
                  color: selectedPlatforms.includes(platform.id) ? platform.color : '#4a6080' 
                }}>
                  {platform.name}
                </span>
                {!platform.connected && (
                  <span className="text-[10px] text-[#4a6080] ml-1">(Not connected)</span>
                )}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Upload Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-4">
            Media Content
          </h3>
          
          {!media ? (
            <motion.div
              className={`
                border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all
                ${isDragging ? 'border-[var(--neon-cyan)] bg-[rgba(0,245,255,0.05)]' : 'border-[rgba(0,245,255,0.2)] hover:border-[rgba(0,245,255,0.4)]'}
              `}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              whileHover={{ scale: 1.01 }}
            >
              <input 
                type="file" 
                accept="video/*,image/*"
                onChange={handleFileSelect}
                className="hidden" 
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-[rgba(0,245,255,0.1)] flex items-center justify-center mb-4">
                    <Upload size={28} className="text-[var(--neon-cyan)]" />
                  </div>
                  <div className="text-sm font-semibold text-white mb-1">
                    Drop your video or image here
                  </div>
                  <div className="text-xs text-[#4a6080]">
                    or click to browse • MP4, MOV, AVI, JPG, PNG up to 4GB
                  </div>
                </div>
              </label>
            </motion.div>
          ) : (
            <div className="relative">
              <div className="rounded-xl overflow-hidden bg-[rgba(0,0,0,0.3)]">
                <img 
                  src={media.preview} 
                  alt="Preview" 
                  className="w-full max-h-[300px] object-contain"
                />
              </div>
              <motion.button
                onClick={() => setMedia(null)}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[rgba(255,0,110,0.8)] flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={16} className="text-white" />
              </motion.button>
              <div className="mt-3 flex items-center gap-4 text-xs text-[#4a6080]">
                <span className="flex items-center gap-1">
                  <Video size={14} />
                  {media.file.name}
                </span>
                <span>{(media.file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* Caption Editor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
              Caption
            </h3>
            <div className="flex items-center gap-2">
              <motion.button
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[rgba(131,56,236,0.1)] border border-[rgba(131,56,236,0.3)] text-xs font-semibold text-[var(--neon-purple)]"
                whileHover={{ scale: 1.02 }}
              >
                <Sparkles size={12} />
                AI Generate
              </motion.button>
              <span className={`text-xs font-['Space_Mono'] ${
                remainingChars < 0 ? 'text-[var(--neon-pink)]' : 'text-[#4a6080]'
              }`}>
                {remainingChars} characters remaining
              </span>
            </div>
          </div>
          
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write your caption..."
            className="w-full h-[150px] bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] rounded-xl p-4 text-sm text-white placeholder-[#4a6080] resize-none focus:outline-none focus:border-[rgba(0,245,255,0.3)]"
          />

          {/* Hashtag Quick Add */}
          <div className="mt-4">
            <div className="flex items-center gap-2 mb-3">
              <Hash size={14} className="text-[var(--neon-purple)]" />
              <span className="text-xs text-[#4a6080] font-['Space_Mono']">Quick hashtags</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {hashtags.slice(0, 6).map((tag, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setCaption(prev => prev + (prev ? ' ' : '') + tag.tag)}
                  className={`
                    px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                    ${tag.type === 'hot' 
                      ? 'bg-[rgba(255,0,110,0.15)] border border-[rgba(255,0,110,0.3)] text-[#ff79a8]' 
                      : 'bg-[rgba(131,56,236,0.15)] border border-[rgba(131,56,236,0.3)] text-[#c084fc]'
                    }
                  `}
                  whileHover={{ scale: 1.05 }}
                >
                  {tag.tag}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Column - Preview & Schedule */}
      <div className="space-y-6">
        {/* Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase flex items-center gap-2">
              <Eye size={16} className="text-[var(--neon-cyan)]" />
              Preview
            </h3>
            <select className="bg-[rgba(0,245,255,0.06)] border border-[rgba(0,245,255,0.15)] rounded-lg px-3 py-1.5 text-xs text-[var(--neon-cyan)] font-['Space_Mono'] outline-none cursor-pointer">
              {selectedPlatforms.map(p => (
                <option key={p} value={p}>{platforms.find(plat => plat.id === p)?.name}</option>
              ))}
            </select>
          </div>

          <div className="bg-[rgba(0,0,0,0.3)] rounded-xl p-4 min-h-[200px]">
            {media ? (
              <img src={media.preview} alt="Preview" className="w-full rounded-lg mb-4" />
            ) : (
              <div className="h-[150px] rounded-lg bg-[rgba(255,255,255,0.02)] flex items-center justify-center mb-4">
                <Image size={40} className="text-[#2a4060]" />
              </div>
            )}
            <div className="text-sm text-white whitespace-pre-wrap">{caption || 'Your caption will appear here...'}</div>
            <div className="mt-3 flex flex-wrap gap-1">
              {caption.includes('#') ? 
                caption.match(/#\w+/g)?.map((tag, idx) => (
                  <span key={idx} className="text-xs text-[var(--neon-cyan)]">{tag} </span>
                )) : null
              }
            </div>
          </div>
        </motion.div>

        {/* Schedule */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-4 flex items-center gap-2">
            <Calendar size={16} className="text-[var(--neon-cyan)]" />
            Schedule
          </h3>

          <div className="flex gap-2 mb-4">
            <motion.button
              onClick={() => setScheduleType('now')}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                scheduleType === 'now' 
                  ? 'bg-[rgba(0,245,255,0.15)] border border-[var(--neon-cyan)] text-[var(--neon-cyan)]'
                  : 'bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.1)] text-[#4a6080]'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              Publish Now
            </motion.button>
            <motion.button
              onClick={() => setScheduleType('scheduled')}
              className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                scheduleType === 'scheduled' 
                  ? 'bg-[rgba(0,245,255,0.15)] border border-[var(--neon-cyan)] text-[var(--neon-cyan)]'
                  : 'bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.1)] text-[#4a6080]'
              }`}
              whileTap={{ scale: 0.98 }}
            >
              Schedule
            </motion.button>
          </div>

          {scheduleType === 'scheduled' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-[#4a6080] font-['Space_Mono'] block mb-2">Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[rgba(0,245,255,0.3)]"
                  />
                </div>
                <div>
                  <label className="text-xs text-[#4a6080] font-['Space_Mono'] block mb-2">Time</label>
                  <input 
                    type="time" 
                    className="w-full bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[rgba(0,245,255,0.3)]"
                  />
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[rgba(6,214,160,0.08)] border border-[rgba(6,214,160,0.2)]">
                <div className="flex items-center gap-2 text-xs text-[var(--neon-green)] mb-1">
                  <Sparkles size={12} />
                  AI Recommended Time
                </div>
                <div className="text-sm font-['Orbitron'] text-white">8:47 PM Today</div>
                <div className="text-xs text-[#4a6080]">Highest engagement predicted</div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* AI Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl p-6"
          style={{ 
            background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))',
            border: '1px solid rgba(131,56,236,0.3)',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase flex items-center gap-2">
              <Sparkles size={16} className="text-[var(--neon-purple)]" />
              AI Analysis
            </h3>
            <RefreshCw size={14} className="text-[var(--neon-purple)] cursor-pointer" />
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#4a6080]">Viral Score</span>
                <span className="text-[var(--neon-cyan)] font-['Orbitron']">87/100</span>
              </div>
              <div className="h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-[var(--neon-purple)] to-[var(--neon-cyan)]" />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[rgba(255,0,110,0.08)] border border-[rgba(255,0,110,0.2)]">
              <div className="text-xs text-[#ff79a8] font-semibold mb-1">💡 Optimization Tip</div>
              <div className="text-xs text-[#4a6080]">
                Adding 3-5 more trending hashtags could increase reach by up to 40%.
              </div>
            </div>
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.button
          className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,245,255,0.3)]"
          style={{
            background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
            color: '#000',
          }}
          whileHover={{ scale: 1.01, boxShadow: '0 0 35px rgba(0,245,255,0.6)' }}
          whileTap={{ scale: 0.98 }}
        >
          {scheduleType === 'now' ? <Send size={18} /> : <Calendar size={18} />}
          {scheduleType === 'now' ? 'Publish Now' : 'Schedule Post'}
        </motion.button>
      </div>
    </div>
  );
}
