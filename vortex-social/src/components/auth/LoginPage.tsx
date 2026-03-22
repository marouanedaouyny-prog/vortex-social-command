'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const { login, register } = useAuth();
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

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.email, formData.password, formData.name);
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--dark-base)', position: 'relative' }}>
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
          background: 'var(--dark-card)',
          border: '1px solid var(--dark-border)',
        }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div 
            className="w-16 h-16 mx-auto bg-gradient-to-br from-[var(--neon-cyan)] to-[var(--neon-purple)] rounded-2xl flex items-center justify-center font-['Orbitron'] text-2xl font-black text-black mb-4"
            style={{ boxShadow: '0 0 30px rgba(0,245,255,0.4)' }}
            whileHover={{ scale: 1.05 }}
          >
            VX
          </motion.div>
          <h1 className="text-2xl font-bold text-white mb-2">VORTEX</h1>
          <p className="text-sm text-[#4a6080]">
            {isLogin ? 'Welcome back to your command center' : 'Create your account'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-xs text-[#4a6080] font-['Space_Mono'] mb-2 uppercase">Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4a6080]" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-12 pr-4 py-3 text-white placeholder-[#4a6080] focus:outline-none focus:border-[rgba(0,245,255,0.3)] transition-colors"
                  placeholder="Your name"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs text-[#4a6080] font-['Space_Mono'] mb-2 uppercase">Email</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4a6080]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-12 pr-4 py-3 text-white placeholder-[#4a6080] focus:outline-none focus:border-[rgba(0,245,255,0.3)] transition-colors"
                placeholder="you@example.com"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-[#4a6080] font-['Space_Mono'] mb-2 uppercase">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4a6080]" />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-[rgba(0,0,0,0.3)] border border-[rgba(255,255,255,0.1)] rounded-xl pl-12 pr-4 py-3 text-white placeholder-[#4a6080] focus:outline-none focus:border-[rgba(0,245,255,0.3)] transition-colors"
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
              className="p-3 rounded-lg bg-[rgba(255,0,110,0.1)] border border-[rgba(255,0,110,0.3)] text-sm text-[var(--neon-pink)]"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
            style={{
              background: 'linear-gradient(135deg, var(--neon-cyan), var(--neon-purple))',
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
        </form>

        {/* Toggle */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-[#4a6080] hover:text-[var(--neon-cyan)] transition-colors"
          >
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <span className="text-[var(--neon-cyan)] font-semibold">
              {isLogin ? 'Sign up' : 'Sign in'}
            </span>
          </button>
        </div>

        {/* Demo hint */}
        <div className="mt-6 p-3 rounded-lg bg-[rgba(131,56,236,0.08)] border border-[rgba(131,56,236,0.2)]">
          <p className="text-xs text-[#4a6080] text-center">
            💡 <span className="text-[var(--neon-purple)]">Demo Mode:</span> Use any email/password to sign in
          </p>
        </div>
      </motion.div>
    </div>
  );
}
