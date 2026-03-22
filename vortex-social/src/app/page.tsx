'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ background: '#020408' }}
      >
        <div className="text-center">
          <motion.div 
            className="w-16 h-16 mx-auto mb-4 rounded-xl flex items-center justify-center font-bold text-2xl"
            style={{ 
              background: 'linear-gradient(135deg, #00f5ff, #8338ec)',
              color: '#000',
              boxShadow: '0 0 30px rgba(0,245,255,0.4)'
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            VX
          </motion.div>
          <Loader2 
            className="animate-spin mx-auto" 
            style={{ color: '#00f5ff' }}
            size={32}
          />
          <p style={{ color: '#4a6080', marginTop: '1rem' }}>Loading VORTEX...</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center"
      style={{ background: '#020408', position: 'relative' }}
    >
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute"
          style={{
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(131,56,236,0.15) 0%, transparent 70%)',
            top: '-200px',
            left: '-200px',
          }}
        />
        <div 
          className="absolute"
          style={{
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,245,255,0.1) 0%, transparent 70%)',
            bottom: '-150px',
            right: '-150px',
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        <motion.div 
          className="w-24 h-24 mx-auto mb-8 rounded-2xl flex items-center justify-center font-bold text-4xl"
          style={{ 
            background: 'linear-gradient(135deg, #00f5ff, #8338ec)',
            color: '#000',
            boxShadow: '0 0 50px rgba(0,245,255,0.5), 0 0 100px rgba(131,56,236,0.3)'
          }}
          whileHover={{ scale: 1.05 }}
        >
          VX
        </motion.div>
        
        <h1 
          className="text-5xl font-bold mb-3"
          style={{ 
            fontFamily: 'Orbitron, sans-serif',
            background: 'linear-gradient(135deg, #00f5ff, #8338ec)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          VORTEX
        </h1>
        
        <p className="text-xl mb-2" style={{ color: '#c8e0f4' }}>
          Social Command Center
        </p>
        
        <p className="text-sm mb-8" style={{ color: '#4a6080', maxWidth: '400px' }}>
          AI-powered social media management. Schedule posts, analyze growth, and maximize your reach.
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard">
            <motion.button
              className="px-8 py-4 rounded-xl font-bold text-lg"
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #8338ec)',
                color: '#000',
                boxShadow: '0 0 30px rgba(0,245,255,0.4)'
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(0,245,255,0.6)' }}
              whileTap={{ scale: 0.98 }}
            >
              🚀 Try Demo
            </motion.button>
          </Link>
        </div>

        <div className="mt-16 flex justify-center gap-8">
          {[
            { icon: '📊', label: 'Analytics', href: '/dashboard/analytics' },
            { icon: '🚀', label: 'Publishing', href: '/dashboard/publish' },
            { icon: '🤖', label: 'AI Studio', href: '/dashboard/ai' },
            { icon: '📅', label: 'Scheduling', href: '/dashboard/calendar' },
            { icon: '📚', label: 'Library', href: '/dashboard/library' },
            { icon: '#️⃣', label: 'Hashtags', href: '/dashboard/hashtags' },
            { icon: '⚙️', label: 'Settings', href: '/dashboard/settings' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="text-center cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => window.location.href = feature.href}
            >
              <div className="text-2xl mb-2">{feature.icon}</div>
              <div className="text-xs text-gray-500">{feature.label}</div>
            </motion.div>
          ))}
        </div>

        <p style={{ color: '#2a4060', marginTop: '3rem', fontSize: '12px' }}>
          Frontend: http://localhost:3005 | API: http://localhost:3001
        </p>
      </motion.div>
    </div>
  );
}
