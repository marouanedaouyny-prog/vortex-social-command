'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, Upload, Sparkles, Calendar as Cal, Image, Play, X, Check, Search, Video, ExternalLink, Loader2, RefreshCw } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const platforms = [
  { id: 'tiktok', name: 'TikTok', icon: '🎵', color: '#00f5ff', connected: true },
  { id: 'instagram', name: 'Instagram', icon: '📸', color: '#ff006e', connected: true },
  { id: 'youtube', name: 'YouTube', icon: '▶️', color: '#ff0000', connected: false },
  { id: 'twitter', name: 'X / Twitter', icon: '🐦', color: '#1da1f2', connected: false },
];

const hashtags = ['#viral', '#fyp', '#reels', '#trending2026', '#contentcreator', '#shorts', '#explore', '#growth'];

const PEXELS_CATEGORIES = ['nature', 'technology', 'business', 'travel', 'food', 'fitness', 'music', 'fashion', 'animals', 'abstract'];

interface PexelsVideo {
  id: number;
  image: string;
  duration: number;
  user: { name: string };
  video_files: { link: string; width: number; height: number }[];
}

export default function PublishPage() {
  const [activeNav, setActiveNav] = useState('publish');
  const [selectedPlatforms, setSelectedPlatforms] = useState(['tiktok', 'instagram']);
  const [scheduleType, setScheduleType] = useState('now');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [caption, setCaption] = useState('');
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [showPexels, setShowPexels] = useState(false);
  const [pexelsQuery, setPexelsQuery] = useState('');
  const [pexelsVideos, setPexelsVideos] = useState<PexelsVideo[]>([]);
  const [pexelsLoading, setPexelsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [videoError, setVideoError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlatform = (id: string) => {
    if (selectedPlatforms.includes(id)) {
      setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
    } else {
      setSelectedPlatforms([...selectedPlatforms, id]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setVideoError(false);
    
    const objectUrl = URL.createObjectURL(file);
    setUploadedUrl(objectUrl);
    setUploadedFile(file);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 15;
      });
    }, 80);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && (file.type.startsWith('video/') || file.type.startsWith('image/'))) {
      processFile(file);
    }
  };

  const handleRemoveFile = () => {
    if (uploadedUrl) {
      URL.revokeObjectURL(uploadedUrl);
    }
    setUploadedFile(null);
    setUploadedUrl(null);
    setUploadProgress(0);
    setVideoError(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handlePexelsSearch = async () => {
    if (!pexelsQuery.trim()) return;
    setPexelsLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/pexels/search?query=${encodeURIComponent(pexelsQuery)}&per_page=12`);
      const data = await response.json();
      if (data.success) {
        setPexelsVideos(data.data.videos || []);
      }
    } catch (error) {
      console.error('Pexels search error:', error);
    }
    setPexelsLoading(false);
  };

  const handleCategoryClick = async (category: string) => {
    setSelectedCategory(category);
    setPexelsLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/pexels/category/${category}`);
      const data = await response.json();
      if (data.success) {
        setPexelsVideos(data.data.videos || []);
      }
    } catch (error) {
      console.error('Pexels category error:', error);
    }
    setPexelsLoading(false);
  };

  const selectPexelsVideo = (video: PexelsVideo) => {
    const hdFile = video.video_files.find(f => f.width >= 1920) || video.video_files[0];
    if (hdFile) {
      setUploadedUrl(hdFile.link);
      setUploadedFile(null);
      setUploadProgress(100);
    }
    setShowPexels(false);
  };

  const handlePublish = () => {
    if (!uploadedUrl || selectedPlatforms.length === 0) return;
    setPublishSuccess(true);
    setTimeout(() => {
      setPublishSuccess(false);
      handleRemoveFile();
      setCaption('');
    }, 3000);
  };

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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Publish Studio</h1></div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {publishSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center gap-3"
            >
              <Check size={20} className="text-green-400" />
              <span className="text-green-400 font-semibold">Post published successfully!</span>
            </motion.div>
          )}

          {showPexels && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 rounded-2xl p-6 overflow-hidden"
              style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Video size={18} className="text-cyan-400" />
                  Stock Videos from Pexels
                </h3>
                <button onClick={() => setShowPexels(false)} className="text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex gap-2 mb-4">
                <div className="flex-1 relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    value={pexelsQuery}
                    onChange={(e) => setPexelsQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handlePexelsSearch()}
                    placeholder="Search stock videos..."
                    className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500"
                  />
                </div>
                <button 
                  onClick={handlePexelsSearch}
                  disabled={pexelsLoading}
                  className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center gap-2"
                >
                  {pexelsLoading ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                  Search
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {PEXELS_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs capitalize ${selectedCategory === cat ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-gray-400 hover:text-white'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {pexelsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 size={32} className="animate-spin text-cyan-400" />
                </div>
              ) : pexelsVideos.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto">
                  {pexelsVideos.map(video => (
                    <motion.button
                      key={video.id}
                      onClick={() => selectPexelsVideo(video)}
                      className="relative rounded-lg overflow-hidden group"
                      whileHover={{ scale: 1.02 }}
                    >
                      <img src={video.image} alt="" className="w-full h-24 object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Play size={24} className="text-white" />
                      </div>
                      <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-white">
                        {video.duration}s
                      </div>
                      <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-[10px] text-gray-400 truncate max-w-[80px]">
                        {video.user.name}
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Search for videos or select a category
                </div>
              )}
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left - Editor */}
            <div className="space-y-6">
              {/* Platforms */}
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">Select Platforms</h3>
                <div className="flex flex-wrap gap-3">
                  {platforms.map((p) => (
                    <motion.button 
                      key={p.id} 
                      onClick={() => togglePlatform(p.id)} 
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${selectedPlatforms.includes(p.id) ? 'border-2' : 'border border-white/10'}`} 
                      style={{ 
                        background: selectedPlatforms.includes(p.id) ? `${p.color}15` : 'transparent', 
                        borderColor: selectedPlatforms.includes(p.id) ? p.color : undefined,
                        opacity: p.connected ? 1 : 0.5
                      }} 
                      whileHover={{ scale: 1.02 }}
                    >
                      <span className="text-lg">{p.icon}</span>
                      <span className="text-sm font-semibold" style={{ color: selectedPlatforms.includes(p.id) ? p.color : '#4a6080' }}>{p.name}</span>
                      {!p.connected && <span className="text-[10px] text-gray-500">(Not connected)</span>}
                    </motion.button>
                  ))}
                </div>
                <Link href="/dashboard/settings">
                  <button className="mt-3 text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                    <Settings size={12} /> Connect more accounts in Settings
                  </button>
                </Link>
              </div>

              {/* Upload */}
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold tracking-widest text-white uppercase">Media Content</h3>
                  <button 
                    onClick={() => setShowPexels(!showPexels)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-xs font-semibold text-purple-400"
                  >
                    <Video size={12} />
                    Stock Videos
                  </button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*,image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                />
                {uploadedUrl ? (
                  <div className="border border-cyan-500/30 rounded-xl overflow-hidden bg-black/30">
                    <div className="relative aspect-video bg-black">
                      {uploadedFile?.type.startsWith('video') || (!uploadedFile && uploadedUrl) ? (
                        <video
                          ref={videoRef}
                          src={uploadedUrl}
                          className="w-full h-full object-contain"
                          controls
                          onError={() => setVideoError(true)}
                          onLoadedData={() => setVideoError(false)}
                        />
                      ) : (
                        <img src={uploadedUrl} alt="Uploaded" className="w-full h-full object-contain" />
                      )}
                      {videoError && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                          <div className="text-center">
                            <Play size={48} className="mx-auto mb-2 text-gray-500" />
                            <p className="text-gray-400 text-sm">Video preview not available</p>
                          </div>
                        </div>
                      )}
                      <button 
                        onClick={handleRemoveFile}
                        className="absolute top-2 right-2 p-2 rounded-full bg-black/70 hover:bg-black text-white"
                      >
                        <X size={16} />
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                          {uploadedFile?.type.startsWith('video') ? (
                            <Play size={18} className="text-cyan-400" />
                          ) : (
                            <Image size={18} className="text-pink-400" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-white truncate">{uploadedFile?.name || 'Stock Video'}</div>
                          <div className="text-xs text-gray-500">
                            {uploadedFile ? `${(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB` : 'From Pexels'}
                          </div>
                        </div>
                        <div className="h-1.5 bg-white/10 rounded-full w-24 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all" style={{ width: `${uploadProgress}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label
                    htmlFor="file-upload"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="border-2 border-dashed border-cyan-500/20 rounded-xl p-10 text-center cursor-pointer hover:border-cyan-500/40 block"
                    style={{ background: 'rgba(0,245,255,0.02)' }}
                  >
                    {isUploading ? (
                      <>
                        <div className="w-10 h-10 mx-auto mb-2 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                        <div className="text-sm text-gray-400">Uploading... {uploadProgress}%</div>
                      </>
                    ) : (
                      <>
                        <Upload size={32} className="mx-auto mb-2 text-cyan-400" />
                        <div className="text-sm text-gray-400">Drop your video or image here</div>
                        <div className="text-xs text-gray-600 mt-1">MP4, MOV, JPG, PNG up to 4GB</div>
                      </>
                    )}
                  </label>
                )}
              </div>

              {/* Caption */}
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold tracking-widest text-white uppercase">Caption</h3>
                  <Link href="/dashboard/ai">
                    <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-xs font-semibold text-purple-400"><Sparkles size={12} />AI Generate</button>
                  </Link>
                </div>
                <textarea 
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full h-[150px] bg-black/30 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 resize-none focus:outline-none focus:border-cyan-500/30" 
                  placeholder="Write your caption..." 
                />
                
                <div className="mt-4">
                  <div className="text-xs text-gray-500 mb-2">Quick hashtags</div>
                  <div className="flex flex-wrap gap-2">
                    {hashtags.map((tag, i) => (
                      <button 
                        key={i} 
                        onClick={() => setCaption(caption + ' ' + tag)}
                        className="px-3 py-1.5 rounded-lg text-xs bg-purple-500/20 text-purple-300 hover:bg-purple-500/30"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Preview & Schedule */}
            <div className="space-y-6">
              {/* Preview */}
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold tracking-widest text-white uppercase flex items-center gap-2"><Image size={16} className="text-cyan-400" />Preview</h3>
                </div>
                <div className="bg-black/30 rounded-xl overflow-hidden">
                  {uploadedUrl ? (
                    <div className="aspect-video bg-black relative">
                      {uploadedFile?.type.startsWith('video') || (!uploadedFile) ? (
                        <video src={uploadedUrl} className="w-full h-full object-contain" muted playsInline />
                      ) : (
                        <img src={uploadedUrl} alt="Preview" className="w-full h-full object-contain" />
                      )}
                    </div>
                  ) : (
                    <div className="aspect-video bg-white/5 flex items-center justify-center">
                      <div className="text-center">
                        <Image size={40} className="mx-auto mb-2 text-gray-600" />
                        <div className="text-sm text-gray-500">Upload a video to see preview</div>
                      </div>
                    </div>
                  )}
                  <div className="p-4">
                    <div className="text-sm text-white whitespace-pre-wrap">{caption || 'Your caption will appear here...'}</div>
                  </div>
                </div>
              </div>

              {/* Schedule */}
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4 flex items-center gap-2"><Cal size={16} className="text-cyan-400" />Schedule</h3>
                <div className="flex gap-2 mb-4">
                  <button onClick={() => setScheduleType('now')} className={`flex-1 py-3 rounded-xl text-sm font-semibold ${scheduleType === 'now' ? 'bg-cyan-500/15 border border-cyan-500 text-cyan-400' : 'bg-white/5 border border-white/10 text-gray-500'}`}>Publish Now</button>
                  <button onClick={() => setScheduleType('scheduled')} className={`flex-1 py-3 rounded-xl text-sm font-semibold ${scheduleType === 'scheduled' ? 'bg-cyan-500/15 border border-cyan-500 text-cyan-400' : 'bg-white/5 border border-white/10 text-gray-500'}`}>Schedule</button>
                </div>
                {scheduleType === 'scheduled' && (
                  <div className="grid grid-cols-2 gap-3">
                    <input type="date" className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                    <input type="time" className="bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-sm text-white" />
                  </div>
                )}
                <div className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                  <div className="text-xs text-green-400 flex items-center gap-1"><Sparkles size={12} />AI Recommended: 8:47 PM Today</div>
                  <div className="text-sm font-bold text-white mt-1">Highest engagement predicted</div>
                </div>
              </div>

              {/* AI Analysis */}
              <div className="rounded-2xl p-6" style={{ background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))', border: '1px solid rgba(131,56,236,0.3)' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4 flex items-center gap-2"><Sparkles size={16} className="text-purple-400" />AI Analysis</h3>
                <div className="space-y-3">
                  <div><div className="flex justify-between text-xs text-gray-500 mb-1"><span>Viral Score</span><span className="text-cyan-400 font-bold">{uploadedUrl ? '87' : '--'}/100</span></div><div className="h-1.5 bg-white/5 rounded-full"><div className="h-full w-[87%] rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" /></div></div>
                  <div className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/20 text-xs text-pink-300">
                    💡 {uploadedUrl ? 'Adding 3-5 more trending hashtags could increase reach by 40%' : 'Upload content to get AI analysis'}
                  </div>
                </div>
              </div>

              <button 
                onClick={handlePublish}
                disabled={!uploadedUrl || selectedPlatforms.length === 0}
                className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ background: 'linear-gradient(135deg, #00f5ff, #8338ec)', color: '#000' }}
              >
                {scheduleType === 'now' ? '🚀 Publish Now' : '📅 Schedule Post'}
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
