'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Demo login - just redirect to dashboard
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 500);
  };

  const handleDemoLogin = () => {
    setLoading(true);
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#020408', position: 'relative' }}>
      {/* Background orbs */}
      <div 
        className="fixed pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(131,56,236,0.2)',
          filter: 'blur(100px)',
          top: '-150px',
          left: '-150px',
          zIndex: 0,
        }}
      />
      <div 
        className="fixed pointer-events-none"
        style={{
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(0,245,255,0.1)',
          filter: 'blur(100px)',
          bottom: '-100px',
          right: '-100px',
          zIndex: 0,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md p-8 rounded-2xl relative z-10"
        style={{
          background: '#0a0f1a',
          border: '1px solid #0d1f3c',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div 
            className="w-16 h-16 mx-auto bg-gradient-to-br from-[#00f5ff] to-[#8338ec] rounded-2xl flex items-center justify-center font-bold text-2xl text-black mb-4"
            style={{ boxShadow: '0 0 30px rgba(0,245,255,0.4)' }}
            whileHover={{ scale: 1.05 }}
          >
            VX
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-2">VORTEX</h1>
          <p className="text-sm" style={{ color: '#4a6080' }}>
            {isLogin ? 'Welcome back to your command center' : 'Create your account'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs mb-2" style={{ color: '#4a6080' }}>Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#4a6080' }} />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/30 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/30 transition-colors"
                  placeholder="Your name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs mb-2" style={{ color: '#4a6080' }}>Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#4a6080' }} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-black/30 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/30 transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs mb-2" style={{ color: '#4a6080' }}>Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#4a6080' }} />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-black/30 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/30 transition-colors"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-3 rounded-lg bg-pink-500/10 border border-pink-500/30 text-sm"
              style={{ color: '#ff006e' }}
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, #00f5ff, #8338ec)',
              color: '#000',
            }}
            whileHover={!loading ? { scale: 1.02, boxShadow: '0 0 35px rgba(0,245,255,0.6)' } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
          >
            {loading ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>

          {/* Demo Login Button */}
          <motion.button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
            style={{
              background: 'transparent',
              border: '2px solid #8338ec',
              color: '#8338ec',
            }}
            whileHover={!loading ? { scale: 1.02, background: 'rgba(131,56,236,0.1)' } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
          >
            🚀 Try Demo Account
          </motion.button>
        </form>

        {/* Toggle */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm hover:text-cyan-400 transition-colors"
            style={{ color: '#4a6080' }}
          >
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span className="text-cyan-400 font-semibold">
              {isLogin ? 'Sign up' : 'Sign in'}
            </span>
          </button>
        </div>

        {/* Demo hint */}
        <div className="mt-6 p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
          <p className="text-xs text-center" style={{ color: '#4a6080' }}>
            💡 <span style={{ color: '#8338ec' }}>Demo Mode:</span> Enter any email/password to continue
          </p>
        </div>
      </motion.div>
    </div>
  );
}
