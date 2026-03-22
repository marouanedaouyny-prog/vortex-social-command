'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, Sparkles, Zap, MessageSquare, Video, Image, Music, Wand2, RefreshCw, Copy, Check, Send } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const aiTools = [
  { id: 'caption', icon: MessageSquare, label: 'Caption Generator', color: '#00f5ff', description: 'Generate engaging captions' },
  { id: 'hashtags', icon: Hash, label: 'Hashtag Suggestions', color: '#8338ec', description: 'Trending tags for your content' },
  { id: 'video', icon: Video, label: 'Video Script', color: '#ff006e', description: 'AI-powered video scripts' },
  { id: 'image', icon: Image, label: 'Image Enhancement', color: '#06d6a0', description: 'Boost visual appeal' },
  { id: 'music', icon: Music, label: 'Sound Selection', color: '#ffbe0b', description: 'Trending audio tracks' },
  { id: 'virality', icon: Zap, label: 'Virality Score', color: '#ef4444', description: 'Predict viral potential' },
];

const generatedCaptions = [
  "🔥 NEW VIDEO ALERT! You're not going to believe this... (swipe to see) 👆",
  "POV: When you finally crack the code 🎯 #viral #fyp #trending",
  "Day 47 of trying something new every day. Here's what happened... 🚀",
  "This changed EVERYTHING for my content. Here's how... ✨",
];

export default function AIStudioPage() {
  const [activeNav, setActiveNav] = useState('ai-studio');
  const [selectedTool, setSelectedTool] = useState('caption');
  const [prompt, setPrompt] = useState('');
  const [generated, setGenerated] = useState<string[]>([]);
  const [copied, setCopied] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      setGenerated(generatedCaptions);
      setIsGenerating(false);
    }, 1500);
  };

  const handleCopy = (index: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(null), 2000);
  };

  const currentTool = aiTools.find(t => t.id === selectedTool);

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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">AI Studio</h1></div>
          <div className="flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 rounded-lg px-3 py-2">
            <Sparkles size={16} className="text-purple-400" />
            <span className="text-xs text-purple-400">GPT-4o Integration Active</span>
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          </div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
            {/* AI Tools Sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl p-5" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4 flex items-center gap-2">
                  <Wand2 size={16} className="text-cyan-400" />
                  AI Tools
                </h3>
                <div className="space-y-2">
                  {aiTools.map(tool => {
                    const Icon = tool.icon;
                    const isSelected = selectedTool === tool.id;
                    return (
                      <motion.button
                        key={tool.id}
                        onClick={() => { setSelectedTool(tool.id); setGenerated([]); setPrompt(''); }}
                        className={`w-full p-3 rounded-xl text-left transition-all ${isSelected ? 'bg-cyan-500/10 border border-cyan-500/30' : 'bg-black/20 border border-transparent hover:border-white/10'}`}
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${tool.color}20` }}>
                            <Icon size={16} style={{ color: tool.color }} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-white">{tool.label}</div>
                            <div className="text-[10px] text-gray-500">{tool.description}</div>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl p-5" style={{ background: 'linear-gradient(145deg, rgba(131,56,236,0.12), rgba(0,245,255,0.06))', border: '1px solid rgba(131,56,236,0.3)' }}>
                <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-3">Usage This Month</h3>
                <div className="text-2xl font-bold text-cyan-400">2,847</div>
                <div className="text-xs text-gray-500">AI generations used</div>
                <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-purple-400 to-cyan-400" />
                </div>
                <div className="text-[10px] text-gray-500 mt-1">71% of 4,000 limit</div>
              </div>
            </div>

            {/* Main Generator */}
            <div className="space-y-6">
              <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${currentTool?.color}20` }}>
                    {currentTool && <currentTool.icon size={20} style={{ color: currentTool.color }} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{currentTool?.label}</h3>
                    <div className="text-xs text-gray-500">{currentTool?.description}</div>
                  </div>
                </div>

                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full h-[120px] bg-black/30 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-gray-500 resize-none focus:outline-none focus:border-cyan-500/30"
                  placeholder={`Describe what you want ${currentTool?.label?.toLowerCase()} to generate...`}
                />

                <div className="flex items-center justify-between mt-4">
                  <div className="flex gap-2">
                    {['🔥 Viral Style', '💼 Professional', '😄 Funny', '🎬 Story'].map((style, i) => (
                      <button key={i} className="px-3 py-1.5 rounded-lg text-xs bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-cyan-500/30">
                        {style}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || isGenerating}
                    className="px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ background: 'linear-gradient(135deg, #00f5ff, #8338ec)', color: '#000' }}
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles size={16} />
                        Generate
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Results */}
              {generated.length > 0 && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold tracking-widest text-white uppercase flex items-center gap-2">
                      <Sparkles size={16} className="text-purple-400" />
                      Generated Results
                    </h3>
                    <button onClick={handleGenerate} className="text-xs flex items-center gap-1 text-cyan-400 hover:text-cyan-300">
                      <RefreshCw size={12} />
                      Regenerate
                    </button>
                  </div>

                  <div className="space-y-3">
                    {generated.map((text, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="p-4 rounded-xl bg-black/30 border border-white/5 hover:border-cyan-500/20 transition-all group"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="text-sm text-gray-300 flex-1">{text}</p>
                          <button
                            onClick={() => handleCopy(i, text)}
                            className="flex items-center gap-1 text-xs text-gray-500 hover:text-cyan-400 transition-colors"
                          >
                            {copied === i ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                            {copied === i ? 'Copied!' : 'Copy'}
                          </button>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Link href="/dashboard/publish">
                            <button className="px-3 py-1.5 rounded-lg text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20">
                              Use in Post
                            </button>
                          </Link>
                          <button className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-gray-400 hover:text-white">
                            Edit
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Prompts */}
              {generated.length === 0 && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-sm font-bold tracking-widest text-white uppercase mb-4">Quick Start Prompts</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'Generate a viral TikTok caption about [topic]',
                      'Create engaging Instagram caption for product launch',
                      'Write a YouTube video description for tech review',
                      'Make a funny social media caption for memes',
                    ].map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => setPrompt(prompt)}
                        className="p-4 rounded-xl text-left bg-black/20 border border-white/5 hover:border-purple-500/30 transition-all"
                      >
                        <div className="text-sm text-gray-300">{prompt}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
