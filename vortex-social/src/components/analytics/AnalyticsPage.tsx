'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { TrendingUp, TrendingDown, Users, Eye, Heart, Share2, MessageCircle, DollarSign } from 'lucide-react';

const performanceData = [
  { name: 'Jan', views: 4000, engagement: 2400, followers: 2400 },
  { name: 'Feb', views: 3000, engagement: 1398, followers: 2210 },
  { name: 'Mar', views: 2000, engagement: 9800, followers: 2290 },
  { name: 'Apr', views: 2780, engagement: 3908, followers: 2000 },
  { name: 'May', views: 1890, engagement: 4800, followers: 2181 },
  { name: 'Jun', views: 2390, engagement: 3800, followers: 2500 },
  { name: 'Jul', views: 3490, engagement: 4300, followers: 2100 },
];

const audienceData = [
  { name: '18-24', value: 35, color: '#00f5ff' },
  { name: '25-34', value: 40, color: '#8338ec' },
  { name: '35-44', value: 15, color: '#ff006e' },
  { name: '45+', value: 10, color: '#06d6a0' },
];

const platformData = [
  { platform: 'TikTok', followers: 1200000, growth: 12.5, engagement: 8.2 },
  { platform: 'Instagram', followers: 876000, growth: 5.3, engagement: 6.1 },
  { platform: 'YouTube', followers: 340000, growth: 8.7, engagement: 4.5 },
  { platform: 'Twitter', followers: 92000, growth: -2.1, engagement: 2.3 },
];

const topPosts = [
  { title: 'Summer Vlog Gone Wrong', platform: 'tiktok', views: 1250000, likes: 185000, comments: 12400, shares: 45000 },
  { title: 'Morning Routine 2026', platform: 'instagram', views: 890000, likes: 142000, comments: 8900, shares: 23000 },
  { title: 'Tech Unboxing Special', platform: 'youtube', views: 567000, likes: 89000, comments: 5600, shares: 12000 },
  { title: 'Behind The Scenes', platform: 'tiktok', views: 432000, likes: 67000, comments: 4200, shares: 8900 },
  { title: 'Q&A Live Stream', platform: 'instagram', views: 321000, likes: 54000, comments: 12300, shares: 5600 },
];

const heatmapData = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => ({
    day,
    hour,
    value: Math.random() * 100,
  }))
).flat();

export default function AnalyticsPage() {
  const [selectedMetric, setSelectedMetric] = useState('views');

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="grid gap-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Eye, label: 'Total Views', value: '2.4M', change: 18.4, color: 'cyan' },
          { icon: Users, label: 'Total Followers', value: '2.5M', change: 8.2, color: 'purple' },
          { icon: Heart, label: 'Total Engagement', value: '847K', change: -3.1, color: 'pink' },
          { icon: DollarSign, label: 'Est. Revenue', value: '$12.4K', change: 24.6, color: 'green' },
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="rounded-xl p-5"
            style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon 
                size={20} 
                style={{ 
                  color: stat.color === 'cyan' ? 'var(--neon-cyan)' : 
                         stat.color === 'purple' ? 'var(--neon-purple)' :
                         stat.color === 'pink' ? 'var(--neon-pink)' : 'var(--neon-green)'
                }} 
              />
              <span className={`flex items-center gap-1 text-xs font-semibold ${
                stat.change >= 0 ? 'text-[var(--neon-green)]' : 'text-[var(--neon-pink)]'
              }`}>
                {stat.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(stat.change)}%
              </span>
            </div>
            <div className="text-xs text-[#4a6080] font-['Space_Mono'] uppercase">{stat.label}</div>
            <div className="text-2xl font-['Orbitron'] font-bold text-white mt-1">{stat.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl p-6"
        style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase">
            Performance Trends
          </h3>
          <div className="flex gap-2">
            {['views', 'engagement', 'followers'].map((metric) => (
              <button
                key={metric}
                onClick={() => setSelectedMetric(metric)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedMetric === metric
                    ? 'bg-[rgba(0,245,255,0.15)] text-[var(--neon-cyan)] border border-[rgba(0,245,255,0.3)]'
                    : 'text-[#4a6080] hover:text-white border border-transparent hover:border-[rgba(255,255,255,0.1)]'
                }`}
              >
                {metric.charAt(0).toUpperCase() + metric.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--neon-cyan)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--neon-cyan)" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--neon-purple)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--neon-purple)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#4a6080" fontSize={11} fontFamily="Space Mono" />
              <YAxis stroke="#4a6080" fontSize={11} fontFamily="Space Mono" />
              <Tooltip
                contentStyle={{
                  background: '#0a0f1a',
                  border: '1px solid #0d1f3c',
                  borderRadius: 8,
                  fontFamily: 'Space Mono',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="views" 
                stroke="var(--neon-cyan)" 
                fillOpacity={1} 
                fill="url(#colorViews)" 
              />
              <Area 
                type="monotone" 
                dataKey="engagement" 
                stroke="var(--neon-purple)" 
                fillOpacity={1} 
                fill="url(#colorEngagement)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Platform Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-6">
            Platform Performance
          </h3>
          
          <div className="space-y-4">
            {platformData.map((platform, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-24 text-xs font-semibold text-white">{platform.platform}</div>
                <div className="flex-1 h-2 bg-[rgba(255,255,255,0.05)] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(platform.followers / 1200000) * 100}%` }}
                    transition={{ delay: 0.5 + idx * 0.1 }}
                    className="h-full rounded-full"
                    style={{
                      background: platform.platform === 'TikTok' ? 'var(--neon-cyan)' :
                                 platform.platform === 'Instagram' ? 'var(--neon-pink)' :
                                 platform.platform === 'YouTube' ? 'var(--neon-yellow)' : 'var(--neon-green)'
                    }}
                  />
                </div>
                <div className="w-20 text-right">
                  <span className="text-xs font-['Orbitron'] text-white">
                    {formatNumber(platform.followers)}
                  </span>
                </div>
                <div className={`w-12 text-right text-xs font-semibold ${
                  platform.growth >= 0 ? 'text-[var(--neon-green)]' : 'text-[var(--neon-pink)]'
                }`}>
                  {platform.growth >= 0 ? '+' : ''}{platform.growth}%
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Audience Demographics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-xl p-6"
          style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
        >
          <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-6">
            Audience Age
          </h3>
          
          <div className="flex items-center gap-8">
            <div className="w-[180px] h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={audienceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="value"
                    paddingAngle={2}
                  >
                    {audienceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-3">
              {audienceData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                    <span className="text-xs text-white">{item.name}</span>
                  </div>
                  <span className="text-xs font-['Orbitron']" style={{ color: item.color }}>
                    {item.value}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Top Posts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="rounded-xl p-6"
        style={{ background: 'var(--dark-card)', border: '1px solid var(--dark-border)' }}
      >
        <h3 className="text-sm font-['Orbitron'] tracking-widest text-white uppercase mb-6">
          Top Performing Posts
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--dark-border)]">
                <th className="text-left text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Post</th>
                <th className="text-left text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Platform</th>
                <th className="text-right text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Views</th>
                <th className="text-right text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Likes</th>
                <th className="text-right text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Comments</th>
                <th className="text-right text-[10px] text-[#4a6080] font-['Space_Mono'] uppercase py-3">Shares</th>
              </tr>
            </thead>
            <tbody>
              {topPosts.map((post, idx) => (
                <tr key={idx} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(0,245,255,0.02)]">
                  <td className="py-4">
                    <span className="text-sm font-semibold text-white">{post.title}</span>
                  </td>
                  <td className="py-4">
                    <span 
                      className="px-2 py-1 rounded-md text-xs font-semibold capitalize"
                      style={{
                        background: `${post.platform === 'tiktok' ? 'var(--neon-cyan)' : post.platform === 'instagram' ? 'var(--neon-pink)' : 'var(--neon-yellow)'}20`,
                        color: post.platform === 'tiktok' ? 'var(--neon-cyan)' : post.platform === 'instagram' ? 'var(--neon-pink)' : 'var(--neon-yellow)'
                      }}
                    >
                      {post.platform}
                    </span>
                  </td>
                  <td className="py-4 text-right text-sm font-['Orbitron'] text-white">{formatNumber(post.views)}</td>
                  <td className="py-4 text-right text-sm font-['Orbitron'] text-[var(--neon-pink)]">{formatNumber(post.likes)}</td>
                  <td className="py-4 text-right text-sm font-['Orbitron'] text-[var(--neon-cyan)]">{formatNumber(post.comments)}</td>
                  <td className="py-4 text-right text-sm font-['Orbitron'] text-[var(--neon-green)]">{formatNumber(post.shares)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
