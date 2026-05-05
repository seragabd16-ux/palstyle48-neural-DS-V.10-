import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Lock, Mail, ArrowRight, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/BrandLogo';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      // Save token (usually in secure cookie, using localStorage for preview)
      localStorage.setItem('antigravity_token', data.token);
      localStorage.setItem('antigravity_user', JSON.stringify(data.user));
      navigate('/admin');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white p-4 relative overflow-hidden">
      
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/10 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md z-10 relative"
      >
        <div className="bg-[#111111] border border-white/10 rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col items-center justify-center mb-10">
            <BrandLogo className="h-8 text-white mb-4" />
            <div className="flex items-center gap-2 text-red-600">
              <Terminal size={14} />
              <span className="text-[10px] font-mono tracking-widest uppercase">RESTRICTED ACCESS</span>
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tighter mt-4">System Login</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-mono p-3 rounded-lg text-center uppercase">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={18} className="text-neutral-500 group-focus-within:text-white transition-colors" />
                </div>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                  placeholder="OPERATIVE EMAIL"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={18} className="text-neutral-500 group-focus-within:text-white transition-colors" />
                </div>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                  placeholder="AUTHORIZATION CODE"
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-white text-black hover:bg-neutral-200 transition-colors py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader size={16} className="animate-spin" />
                  AUTHENTICATING...
                </>
              ) : (
                <>
                  INITIALIZE UPLINK
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};
