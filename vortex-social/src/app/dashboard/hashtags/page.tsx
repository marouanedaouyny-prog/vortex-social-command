'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, Search, TrendingUp, Plus, Copy, Check, Sparkles, Zap, Flame, Star, Target, RefreshCw } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const trendingHashtags = [
  { tag: '#viral', posts: '142M', growth: 18.4, category: 'trending', platform: 'All' },
  { tag: '#fyp', posts: '98.5M', growth: 12.1, category: 'trending', platform: 'TikTok' },
  { tag: '#reels', posts: '76.2M', growth: 8.7, category: 'trending', platform: 'Instagram' },
  { tag: '#trending2026', posts: '2.1M', growth: 45.2, category: 'hot', platform: 'All' },
  { tag: '#contentcreator', posts: '15.4M', growth: 22.3, category: 'trending', platform: 'All' },
  { tag: '#shorts', posts: '34.8M', growth: 15.6, category: 'trending', platform: 'YouTube' },
  { tag: '#explore', posts: '28.9M', growth: 9.2, category: 'trending', platform: 'Instagram' },
  { tag: '#growth', posts: '12.3M', growth: 31.4, category: 'rising', platform: 'All' },
];

const savedHashtags = [
  { id: 1, name: 'Tech & Gadgets', tags: ['#tech', '#gadgets', '#innovation', '#technology', '#smartphone', '#gadget', '#techreview'], color: '#00f5ff' },
  { id: 2, name: 'Lifestyle', tags: ['#lifestyle', '#life', '#living', '#style', '#fashion', '#motivation'], color: '#ff006e' },
  { id: 3, name: 'Travel', tags: ['#travel', '#wanderlust', '#adventure', '#explore', '#vacation', '#travelgram'], color: '#8338ec' },
  { id: 4, name: 'Fitness', tags: ['#fitness', '#workout', '#gym', '#health', '#fit', '#training'], color: '#06d6a0' },
];

const platformFilters = ['All', 'TikTok', 'Instagram', 'YouTube', 'Twitter'];

export default function HashtagsPage() {
  const [activeNav, setActiveNav] = useState('hashtags');
  const [platform, setPlatform] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedTag, setCopiedTag] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredHashtags = trendingHashtags.filter(h => {
    const matchesPlatform = platform === 'All' || h.platform === 'All' || h.platform === platform;
    const matchesSearch = h.tag.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || h.category === selectedCategory;
    return matchesPlatform && matchesSearch && matchesCategory;
  });

  const handleCopy = (tag: string) => {
    navigator.clipboard.writeText(tag);
    setCopiedTag(tag);
    setTimeout(() => setCopiedTag(null), 2000);
  };

  const handleCopyGroup = (tags: string[]) => {
    navigator.clipboard.writeText(tags.join(' '));
    setCopiedTag(tags[0]);
    setTimeout(() => setCopiedTag(null), 2000);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hot': return <Flame size={14} className="text-red-400" />;
      case 'trending': return <TrendingUp size={14} className="text-cyan-400" />;
      case 'rising': return <Zap size={14} className="text-yellow-400" />;
      default: return null;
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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Hashtag Manager</h1></div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm flex items-center gap-2">
              <RefreshCw size={14} />
              Refresh Trends
            </button>
            <Link href="/dashboard/ai">
              <button className="px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm flex items-center gap-2">
                <Sparkles size={14} />
                AI Suggestions
              </button>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          {/* Trending Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-cyan-400" />
                Trending Hashtags
              </h2>
              <div className="flex gap-2">
                {platformFilters.map(p => (
                  <button
                    key={p}
                    onClick={() => setPlatform(p)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${platform === p ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400' : 'bg-white/5 border border-white/10 text-gray-500 hover:text-white'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              {[
                { label: 'Hot', value: 'hot', icon: Flame, color: '#ef4444' },
                { label: 'Trending', value: 'trending', icon: TrendingUp, color: '#00f5ff' },
                { label: 'Rising', value: 'rising', icon: Zap, color: '#ffbe0b' },
                { label: 'All', value: 'all', icon: Star, color: '#8338ec' },
              ].map(cat => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`p-4 rounded-xl flex items-center gap-3 transition-all ${selectedCategory === cat.value ? 'bg-cyan-500/10 border border-cyan-500/30' : 'bg-white/5 border border-transparent hover:border-white/10'}`}
                >
                  <cat.icon size={20} style={{ color: cat.color }} />
                  <span className="text-sm font-semibold text-white">{cat.label}</span>
                </button>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
              <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 text-xs text-gray-500 font-semibold">
                <div className="col-span-4">Hashtag</div>
                <div className="col-span-3">Posts</div>
                <div className="col-span-2">Growth</div>
                <div className="col-span-2">Platform</div>
                <div className="col-span-1">Action</div>
              </div>
              {filteredHashtags.map((tag, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-12 gap-4 p-4 border-b border-white/5 hover:bg-white/5 items-center"
                >
                  <div className="col-span-4 flex items-center gap-2">
                    {getCategoryIcon(tag.category)}
                    <span className="text-sm font-semibold text-white">{tag.tag}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded ${tag.category === 'hot' ? 'bg-red-500/20 text-red-400' : tag.category === 'trending' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {tag.category.toUpperCase()}
                    </span>
                  </div>
                  <div className="col-span-3 text-sm text-gray-400">{tag.posts}</div>
                  <div className="col-span-2">
                    <span className="text-sm font-semibold text-green-400">+{tag.growth}%</span>
                  </div>
                  <div className="col-span-2 text-xs text-gray-400">{tag.platform}</div>
                  <div className="col-span-1">
                    <button
                      onClick={() => handleCopy(tag.tag)}
                      className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-cyan-400 transition-all"
                    >
                      {copiedTag === tag.tag ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Saved Groups */}
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <Hash size={20} className="text-purple-400" />
              Saved Groups
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedHashtags.map(group => (
                <div key={group.id} className="rounded-xl p-5" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ background: group.color }} />
                      <span className="text-sm font-bold text-white">{group.name}</span>
                    </div>
                    <button
                      onClick={() => handleCopyGroup(group.tags)}
                      className="flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300"
                    >
                      {copiedTag === group.tags[0] ? <Check size={12} /> : <Copy size={12} />}
                      {copiedTag === group.tags[0] ? 'Copied!' : 'Copy All'}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.tags.map((tag, i) => (
                      <button
                        key={i}
                        onClick={() => handleCopy(tag)}
                        className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-gray-300 hover:bg-white/10 transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button className="rounded-xl p-5 border-2 border-dashed border-gray-700 text-gray-500 hover:border-cyan-500/30 hover:text-cyan-400 transition-all flex items-center justify-center gap-2">
                <Plus size={20} />
                Create New Group
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
