'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { LayoutDashboard, BarChart3, Rocket, Calendar, Bot, Library, Hash, Settings, LogOut, User, Bell, Shield, CreditCard, Key, Globe, Palette, Moon, Sun, Monitor, Save, Check, ExternalLink, RefreshCw, Trash2 } from 'lucide-react';

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', href: '/dashboard/analytics' },
  { id: 'publish', icon: Rocket, label: 'Publish', href: '/dashboard/publish' },
  { id: 'calendar', icon: Calendar, label: 'Schedule', href: '/dashboard/calendar' },
  { id: 'ai-studio', icon: Bot, label: 'AI Studio', href: '/dashboard/ai' },
  { id: 'library', icon: Library, label: 'Library', href: '/dashboard/library' },
  { id: 'hashtags', icon: Hash, label: 'Hashtags', href: '/dashboard/hashtags' },
];

const settingsSections = [
  { id: 'profile', icon: User, label: 'Profile' },
  { id: 'social', icon: Globe, label: 'Social Accounts' },
  { id: 'notifications', icon: Bell, label: 'Notifications' },
  { id: 'billing', icon: CreditCard, label: 'Billing' },
  { id: 'api', icon: Key, label: 'API Keys' },
  { id: 'appearance', icon: Palette, label: 'Appearance' },
];

const socialPlatforms = [
  { id: 'tiktok', platform: 'TikTok', icon: '🎵', color: '#00f5ff', clientIdEnv: 'TIKTOK_CLIENT_KEY' },
  { id: 'instagram', platform: 'Instagram', icon: '📸', color: '#ff006e', clientIdEnv: 'INSTAGRAM_CLIENT_ID' },
  { id: 'youtube', platform: 'YouTube', icon: '▶️', color: '#ff0000', clientIdEnv: 'YOUTUBE_CLIENT_ID' },
  { id: 'twitter', platform: 'Twitter / X', icon: '🐦', color: '#1da1f2', clientIdEnv: 'TWITTER_CLIENT_ID' },
  { id: 'facebook', platform: 'Facebook', icon: '👥', color: '#4267B2', clientIdEnv: 'FACEBOOK_CLIENT_ID' },
];

const connectedAccountsData = [
  { id: '1', platform: 'TikTok', icon: '🎵', connected: true, username: '@vortex_creator', followers: '1.2M' },
  { id: '2', platform: 'Instagram', icon: '📸', connected: true, username: '@vortex.studio', followers: '876K' },
  { id: '3', platform: 'YouTube', icon: '▶️', connected: false, username: null, followers: null },
  { id: '4', platform: 'Twitter', icon: '🐦', connected: false, username: null, followers: null },
  { id: '5', platform: 'Facebook', icon: '👥', connected: false, username: null, followers: null },
];

export default function SettingsPage() {
  const [activeNav, setActiveNav] = useState('settings');
  const [activeSection, setActiveSection] = useState('profile');
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [connecting, setConnecting] = useState<string | null>(null);
  const [accounts, setAccounts] = useState(connectedAccountsData);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    posts: true,
    analytics: true,
    marketing: false,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleConnect = async (platform: typeof socialPlatforms[0]) => {
    setConnecting(platform.id);
    try {
      const response = await fetch(`http://localhost:3001/api/oauth/${platform.id}/authorize`);
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setAccounts(prev => prev.map(acc => 
          acc.platform === platform.platform 
            ? { ...acc, connected: true, username: `@${platform.id}_user`, followers: '0' }
            : acc
        ));
      }
    } catch (error) {
      console.error('OAuth error:', error);
      setAccounts(prev => prev.map(acc => 
        acc.platform === platform.platform 
          ? { ...acc, connected: true, username: `@${platform.id}_user`, followers: '0' }
          : acc
      ));
    }
    setConnecting(null);
  };

  const handleDisconnect = (platformId: string) => {
    setAccounts(prev => prev.map(acc => 
      acc.platform.toLowerCase().includes(platformId) || 
      (platformId === 'twitter' && acc.platform === 'Twitter')
        ? { ...acc, connected: false, username: null, followers: null }
        : acc
    ));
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
          <div><div className="text-xs font-bold tracking-[4px] text-cyan-400 uppercase">// VORTEX COMMAND CENTER</div><h1 className="text-xl font-bold text-white mt-1">Settings</h1></div>
        </header>

        <main className="flex-1 p-8 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
            {/* Sidebar */}
            <div className="space-y-2">
              {settingsSections.map(section => {
                const Icon = section.icon;
                const isActive = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400' : 'bg-white/5 border border-transparent text-gray-400 hover:text-white hover:bg-white/10'}`}
                  >
                    <Icon size={18} />
                    <span className="text-sm font-semibold">{section.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="space-y-6">
              {activeSection === 'profile' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-6">Profile Settings</h3>
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 border-4 border-cyan-500/30 flex items-center justify-center text-2xl font-bold text-white">VX</div>
                    <div>
                      <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">Change Avatar</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-500 mb-2 block">Full Name</label>
                      <input type="text" defaultValue="Vortex Creator" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-2 block">Email</label>
                      <input type="email" defaultValue="creator@vortex.social" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-2 block">Username</label>
                      <input type="text" defaultValue="@vortex_creator" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 mb-2 block">Company</label>
                      <input type="text" defaultValue="VORTEX Studios" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button onClick={handleSave} className="px-6 py-3 rounded-xl text-sm font-bold flex items-center gap-2" style={{ background: 'linear-gradient(135deg, #00f5ff, #8338ec)', color: '#000' }}>
                      {saved ? <><Check size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
                    </button>
                  </div>
                </div>
              )}

              {activeSection === 'social' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-2">Connect Social Accounts</h3>
                  <p className="text-sm text-gray-500 mb-6">Connect your social media accounts to start publishing</p>
                  
                  <div className="space-y-3 mb-6">
                    {socialPlatforms.map((platform) => {
                      const account = accounts.find(a => a.platform.toLowerCase().includes(platform.id) || (platform.id === 'twitter' && a.platform === 'Twitter'));
                      const isConnected = account?.connected;
                      
                      return (
                        <div key={platform.id} className="flex items-center justify-between p-4 rounded-xl bg-black/30 border border-white/5">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{platform.icon}</span>
                            <div>
                              <div className="text-sm font-semibold text-white">{platform.platform}</div>
                              {isConnected && account ? (
                                <div className="text-xs text-gray-500">{account.username} · {account.followers} followers</div>
                              ) : (
                                <div className="text-xs text-gray-500">Not connected</div>
                              )}
                            </div>
                          </div>
                          {isConnected ? (
                            <div className="flex gap-2">
                              <button className="p-2 rounded-lg hover:bg-white/10 text-gray-400">
                                <RefreshCw size={16} />
                              </button>
                              <button 
                                onClick={() => handleDisconnect(platform.id)}
                                className="p-2 rounded-lg hover:bg-red-500/20 text-gray-400 hover:text-red-400"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          ) : (
                            <button 
                              onClick={() => handleConnect(platform)}
                              disabled={connecting === platform.id}
                              className="px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
                              style={{ background: `${platform.color}20`, border: `1px solid ${platform.color}50`, color: platform.color }}
                            >
                              {connecting === platform.id ? (
                                <RefreshCw size={14} className="animate-spin" />
                              ) : (
                                <ExternalLink size={14} />
                              )}
                              Connect
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">ℹ️</div>
                      <div>
                        <div className="text-sm font-semibold text-white">OAuth Setup Required</div>
                        <div className="text-xs text-gray-400 mt-1">
                          To connect real accounts, add your API credentials in the backend .env file. 
                          Get credentials from: TikTok Developers, Meta for Developers, Google Cloud Console, or Twitter Developer Portal.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'notifications' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-6">Notification Preferences</h3>
                  <div className="space-y-4">
                    {[
                      { key: 'email', label: 'Email Notifications', desc: 'Receive updates via email' },
                      { key: 'push', label: 'Push Notifications', desc: 'Browser push notifications' },
                      { key: 'posts', label: 'Post Notifications', desc: 'When posts are published' },
                      { key: 'analytics', label: 'Analytics Reports', desc: 'Weekly performance reports' },
                      { key: 'marketing', label: 'Marketing Emails', desc: 'Tips and promotional content' },
                    ].map(item => (
                      <div key={item.key} className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
                        <div>
                          <div className="text-sm font-semibold text-white">{item.label}</div>
                          <div className="text-xs text-gray-500">{item.desc}</div>
                        </div>
                        <button
                          onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key as keyof typeof notifications] })}
                          className={`w-12 h-6 rounded-full transition-all ${notifications[item.key as keyof typeof notifications] ? 'bg-cyan-500' : 'bg-gray-600'}`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-white transition-transform ${notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === 'billing' && (
                <div className="space-y-6">
                  <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                    <h3 className="text-lg font-bold text-white mb-6">Current Plan</h3>
                    <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30">
                      <div>
                        <div className="text-sm text-cyan-400 font-semibold">Pro Plan</div>
                        <div className="text-2xl font-bold text-white">$29<span className="text-sm text-gray-500 font-normal">/month</span></div>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">Upgrade</button>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-4">
                      {[
                        { label: 'AI Generations', value: '2,847 / 4,000' },
                        { label: 'Storage', value: '12.4 / 50 GB' },
                        { label: 'Team Members', value: '3 / 5' },
                      ].map((stat, i) => (
                        <div key={i} className="p-3 rounded-xl bg-black/20">
                          <div className="text-xs text-gray-500">{stat.label}</div>
                          <div className="text-sm font-semibold text-white">{stat.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                    <h3 className="text-lg font-bold text-white mb-6">Connected Social Accounts</h3>
                    <div className="space-y-3">
                      {connectedAccounts.map((acc, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">{acc.icon}</span>
                            <div>
                              <div className="text-sm font-semibold text-white">{acc.platform}</div>
                              <div className="text-xs text-gray-500">{acc.connected ? acc.username : 'Not connected'}</div>
                            </div>
                          </div>
                          <button className={`px-4 py-2 rounded-lg text-sm font-semibold ${acc.connected ? 'bg-green-500/10 border border-green-500/30 text-green-400' : 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'}`}>
                            {acc.connected ? 'Connected' : 'Connect'}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'appearance' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-6">Appearance</h3>
                  <div className="mb-6">
                    <label className="text-xs text-gray-500 mb-3 block">Theme</label>
                    <div className="flex gap-4">
                      {[
                        { id: 'dark', icon: Moon, label: 'Dark' },
                        { id: 'light', icon: Sun, label: 'Light' },
                        { id: 'system', icon: Monitor, label: 'System' },
                      ].map(t => (
                        <button
                          key={t.id}
                          onClick={() => setTheme(t.id)}
                          className={`flex-1 p-4 rounded-xl flex flex-col items-center gap-2 border transition-all ${theme === t.id ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-black/20 border-white/10 hover:border-white/20'}`}
                        >
                          <t.icon size={24} className={theme === t.id ? 'text-cyan-400' : 'text-gray-500'} />
                          <span className={`text-sm font-semibold ${theme === t.id ? 'text-white' : 'text-gray-500'}`}>{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-3 block">Accent Color</label>
                    <div className="flex gap-3">
                      {['#00f5ff', '#8338ec', '#ff006e', '#06d6a0', '#ffbe0b', '#ef4444'].map((color, i) => (
                        <button key={i} className="w-10 h-10 rounded-full border-2 border-transparent hover:border-white transition-all" style={{ background: color }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'security' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-6">Security</h3>
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-sm font-semibold text-white">Change Password</div>
                      </div>
                      <div className="space-y-3">
                        <input type="password" placeholder="Current password" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                        <input type="password" placeholder="New password" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                        <input type="password" placeholder="Confirm new password" className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm text-white" />
                      </div>
                    </div>
                    <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Two-Factor Authentication</div>
                          <div className="text-xs text-gray-500">Add an extra layer of security</div>
                        </div>
                        <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">Enable</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'api' && (
                <div className="rounded-2xl p-6" style={{ background: '#0a0f1a', border: '1px solid #0d1f3c' }}>
                  <h3 className="text-lg font-bold text-white mb-6">API Keys</h3>
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5 mb-4">
                    <div className="text-sm font-semibold text-white mb-2">Your API Key</div>
                    <div className="flex items-center gap-2">
                      <input type="password" value="sk_live_vortex_xxxxxxxxxxxxx" readOnly className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-2 text-sm text-gray-400 font-mono" />
                      <button className="px-4 py-2 rounded-lg bg-white/10 text-white text-sm">Copy</button>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm">Generate New Key</button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
