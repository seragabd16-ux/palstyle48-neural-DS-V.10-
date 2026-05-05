import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Database, Key, CheckCircle, ArrowRight, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BrandLogo } from '../../components/BrandLogo';

export const SetupWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Step 1: Admin config
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Step 2: Connections config (Optional for now)
  const [shopifyDomain, setShopifyDomain] = useState(import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || '');

  const handleAdminSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        throw new Error(`Server returned invalid response. Check database connection.`);
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Setup failed');

      localStorage.setItem('antigravity_token', data.token);
      localStorage.setItem('antigravity_user', JSON.stringify(data.user));
      
      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const completeSetup = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-white p-4 relative overflow-hidden">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-red-600/5 blur-[120px] rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-2xl z-10 relative"
      >
        <div className="flex flex-col items-center justify-center mb-10">
          <BrandLogo className="h-10 text-white mb-6" />
          <h1 className="text-3xl font-black uppercase tracking-tighter">System Initialization</h1>
          <div className="flex items-center gap-2 mt-4 text-xs font-mono tracking-widest uppercase">
            <span className={step === 1 ? 'text-red-500' : 'text-neutral-500'}>01. Core Ops</span>
            <span className="text-neutral-700">/</span>
            <span className={step === 2 ? 'text-red-500' : 'text-neutral-500'}>02. Data Sync</span>
            <span className="text-neutral-700">/</span>
            <span className={step === 3 ? 'text-red-500' : 'text-neutral-500'}>03. Launch</span>
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden min-h-[400px]">
          
          <AnimatePresence mode="wait">
            
            {step === 1 && (
              <motion.form 
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleAdminSetup}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                  <Terminal className="text-red-500" />
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-widest">Master Admin Profile</h2>
                    <p className="text-xs text-neutral-500 font-mono mt-1">Create the primary operative account.</p>
                  </div>
                </div>

                {error && (
                  <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-xs font-mono p-3 rounded-lg uppercase">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <input 
                    type="text" required placeholder="FULL NAME"
                    value={name} onChange={e => setName(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                  />
                  <input 
                    type="email" required placeholder="OPERATIVE EMAIL"
                    value={email} onChange={e => setEmail(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                  />
                  <input 
                    type="password" required placeholder="SECURE AUTHORIZATION CODE"
                    value={password} onChange={e => setPassword(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 px-4 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                  />
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" disabled={loading}
                    className="w-full bg-white text-black hover:bg-neutral-200 py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 group transition-all"
                  >
                    {loading ? <Loader size={16} className="animate-spin" /> : 'ESTABLISH ADMIN'}
                  </button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                  <Database className="text-red-500" />
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-widest">Connect Data Sources</h2>
                    <p className="text-xs text-neutral-500 font-mono mt-1">Configure environment integration. OAuth features can be mapped later.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/5 space-y-2">
                    <label className="text-xs font-mono uppercase tracking-widest text-neutral-400">Shopify Data Origin</label>
                    <input 
                      type="text" 
                      value={shopifyDomain} 
                      onChange={e => setShopifyDomain(e.target.value)}
                      placeholder="store.myshopify.com"
                      className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-2 px-3 text-sm outline-none focus:border-red-500/50 transition-all font-mono"
                    />
                    <p className="text-[10px] text-neutral-500 font-mono">Managed via .env standard configuration.</p>
                  </div>
                  
                  <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-center justify-between opacity-50 pointer-events-none">
                    <div className="flex items-center gap-3">
                      <Key className="text-neutral-500" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest">OAuth Integration Network</p>
                        <p className="text-[10px] font-mono text-neutral-400 mt-1">To be configured from Omni Nexus panel post-installation.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => setStep(3)}
                    className="w-full bg-white text-black hover:bg-neutral-200 py-3.5 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 group transition-all"
                  >
                    CONFIRM NETWORK
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex flex-col items-center justify-center text-center py-12 space-y-6"
              >
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle size={40} />
                </div>
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tighter">System Online</h2>
                  <p className="text-xs text-neutral-400 font-mono mt-2">Neural Engine is initialized and ready for command.</p>
                </div>

                <button 
                  onClick={completeSetup}
                  className="bg-red-600 text-white hover:bg-red-700 py-4 px-8 rounded-xl font-black text-xs tracking-widest uppercase flex items-center justify-center gap-2 group transition-all mt-4 w-full"
                >
                  ENTER NEURAL ENGINE
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
