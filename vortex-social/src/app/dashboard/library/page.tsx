'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, Search, Filter, Grid, List, Upload, Play, Image as ImageIcon, Video, Music, FileText, Download, Trash2, Share2, MoreVertical, FolderOpen } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const mediaItems = [
  { id: 1, type: 'video', name: 'Summer_Vlog_Final.mp4', size: '2.4 GB', date: '2026-03-12', thumbnail: '🎬', platform: 'TikTok, IG', duration: '3:24' },
  { id: 2, type: 'image', name: 'Product_Shot_01.jpg', size: '4.2 MB', date: '2026-03-11', thumbnail: '📸', platform: 'Instagram', duration: null },
  { id: 3, type: 'video', name: 'Tech_Unboxing_Review.mp4', size: '1.8 GB', date: '2026-03-10', thumbnail: '🎬', platform: 'YouTube', duration: '8:15' },
  { id: 4, type: 'audio', name: 'Trending_Beat_128BPM.mp3', size: '8.4 MB', date: '2026-03-09', thumbnail: '🎵', platform: 'TikTok', duration: '2:30' },
  { id: 5, type: 'image', name: 'BTS_Filtered_03.png', size: '2.1 MB', date: '2026-03-08', thumbnail: '📸', platform: 'All', duration: null },
  { id: 6, type: 'video', name: 'Day_In_My_Life_Pt2.mp4', size: '3.1 GB', date: '2026-03-07', thumbnail: '🎬', platform: 'TikTok, IG, YT', duration: '5:42' },
  { id: 7, type: 'image', name: 'Thumbnail_Concept_A.jpg', size: '1.2 MB', date: '2026-03-06', thumbnail: '📸', platform: 'YouTube', duration: null },
  { id: 8, type: 'video', name: 'Q&A_Session_Clip.mp4', size: '890 MB', date: '2026-03-05', thumbnail: '🎬', platform: 'Instagram', duration: '1:15' },
];

const folders = [
  { id: 1, name: 'TikTok Content', count: 24, color: '#00f5ff' },
  { id: 2, name: 'Instagram Reels', count: 18, color: '#ff006e' },
  { id: 3, name: 'YouTube Shorts', count: 12, color: '#ff0000' },
  { id: 4, name: 'Raw Footage', count: 45, color: '#8338ec' },
];

const filters = ['All', 'Videos', 'Images', 'Audio', 'Documents'];

export default function LibraryPage() {
  const [activeNav, setActiveNav] = useState('library');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = mediaItems.filter(item => {
    const matchesFilter = activeFilter === 'All' || 
      (activeFilter === 'Videos' && item.type === 'video') ||
      (activeFilter === 'Images' && item.type === 'image') ||
      (activeFilter === 'Audio' && item.type === 'audio');
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'video': return <Video size={24} className="text-cyan-400" />;
      case 'image': return <ImageIcon size={24} className="text-pink-400" />;
      case 'audio': return <Music size={24} className="text-yellow-400" />;
      default: return <FileText size={24} className="text-gray-400" />;
    }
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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Media Library</h1></div>
          <button className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 text-black text-sm font-bold flex items-center gap-2" style={{ boxShadow: '0 0 20px rgba(0,245,255,0.3)' }}>
            <Upload size={16} />
            Upload Files
          </button>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Files', value: '89', icon: FolderOpen, color: '#00f5ff' },
              { label: 'Videos', value: '34', icon: Video, color: '#ff006e' },
              { label: 'Images', value: '42', icon: ImageIcon, color: '#8338ec' },
              { label: 'Audio', value: '13', icon: Music, color: '#ffbe0b' },
            ].map((stat, i) => (
              <div key={i} className="rounded-xl p-4" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center gap-3">
                  <stat.icon size={20} style={{ color: stat.color }} />
                  <div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
            {/* Folders */}
            <div className="space-y-4">
              <div className="rounded-2xl p-5" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">Folders</h3>
                <div className="space-y-2">
                  {folders.map(folder => (
                    <button key={folder.id} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all">
                      <FolderOpen size={18} style={{ color: folder.color }} />
                      <div className="flex-1 text-left">
                        <div className="text-sm font-semibold text-white">{folder.name}</div>
                        <div className="text-xs text-gray-500">{folder.count} files</div>
                      </div>
                    </button>
                  ))}
                </div>
                <button className="w-full mt-3 p-3 rounded-xl border border-dashed border-gray-700 text-gray-500 text-sm hover:border-cyan-500/30 hover:text-cyan-400 transition-all">
                  + Create Folder
                </button>
              </div>

              <div className="rounded-2xl p-5" style={{ background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))', border: '1px solid rgba(131,56,236,0.3)' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-3">Storage</h3>
                <div className="text-2xl font-bold text-cyan-400">12.4 GB</div>
                <div className="text-xs text-gray-500 mb-3">of 50 GB used</div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[24.8%] rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                </div>
              </div>
            </div>

            {/* Files */}
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex items-center gap-4">
                <div className="flex-1 relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search files..."
                    className="w-full bg-black/30 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/30"
                  />
                </div>
                <div className="flex gap-2">
                  {filters.map(filter => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeFilter === filter ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400' : 'bg-white/5 border border-white/10 text-gray-500 hover:text-white'}`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1 bg-black/30 rounded-lg p-1">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-500'}`}><Grid size={16} /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'bg-cyan-500/20 text-cyan-400' : 'text-gray-500'}`}><List size={16} /></button>
                </div>
              </div>

              {/* Grid View */}
              {viewMode === 'grid' && (
                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredItems.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-xl overflow-hidden" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}
                    >
                      <div className="aspect-video bg-black/40 flex items-center justify-center relative group">
                        <div className="text-4xl">{item.thumbnail}</div>
                        {item.duration && (
                          <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-xs text-white">{item.duration}</div>
                        )}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button className="p-2 rounded-full bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"><Play size={16} /></button>
                          <button className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><Download size={16} /></button>
                          <button className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20"><Share2 size={16} /></button>
                        </div>
                      </div>
                      <div className="p-3">
                        <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-500">{item.size}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400">{item.platform}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* List View */}
              {viewMode === 'list' && (
                <div className="rounded-xl overflow-hidden" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-xs text-gray-500 font-semibold">
                    <div className="col-span-1">Type</div>
                    <div className="col-span-4">Name</div>
                    <div className="col-span-2">Size</div>
                    <div className="col-span-2">Platform</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-1">Actions</div>
                  </div>
                  {filteredItems.map(item => (
                    <div key={item.id} className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 hover:bg-white/5 items-center">
                      <div className="col-span-1">{getIcon(item.type)}</div>
                      <div className="col-span-4">
                        <div className="text-sm font-semibold text-white truncate">{item.name}</div>
                        {item.duration && <div className="text-xs text-gray-500">{item.duration}</div>}
                      </div>
                      <div className="col-span-2 text-sm text-gray-400">{item.size}</div>
                      <div className="col-span-2 text-xs text-gray-400">{item.platform}</div>
                      <div className="col-span-2 text-xs text-gray-500">{item.date}</div>
                      <div className="col-span-1 flex gap-2">
                        <button className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white"><Play size={14} /></button>
                        <button className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white"><MoreVertical size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
