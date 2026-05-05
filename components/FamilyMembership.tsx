
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Users, Star, ShieldCheck, ArrowRight, Loader, CheckCircle, Copy } from 'lucide-react';

export const FamilyMembership: React.FC = () => {
  const { theme } = useStore();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'granted'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const [isCopied, setIsCopied] = useState(false);

  // LOGIC: Data Transmission to Google Sheets / API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');

    // ---------------------------------------------------------
    // TODO: INTEGRATION POINT FOR GOOGLE SHEETS / KLAVIYO
    // ---------------------------------------------------------
    // Example: fetch('YOUR_GOOGLE_SHEET_WEBHOOK_URL', { method: 'POST', body: JSON.stringify(formData) })
    
    console.log("Transmitting Identity Data:", formData);

    // Simulate Network Delay
    setTimeout(() => {
      setFormState('granted');
    }, 2000);
  };

  const copyCode = () => {
    navigator.clipboard.writeText("FAMILY12");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const MotionDiv = motion.div as any;

  return (
    <section className="py-32 px-6 relative overflow-hidden">
       <div className={`max-w-6xl mx-auto rounded-[3rem] border overflow-hidden relative ${
          theme === 'dark' ? 'bg-neutral-900 border-white/5' : 'bg-neutral-100 border-black/5'
       }`}>
          
          {/* Background FX */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* LEFT: Manifesto & Benefits */}
            <div className="p-12 md:p-20 flex flex-col justify-between relative z-10">
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <Users size={20} className={theme === 'dark' ? 'text-white' : 'text-black'} />
                     <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-red">Inner Circle</span>
                  </div>
                  <h2 className={`text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                     PalStyle <br/><span className="text-brand-red">Family</span>
                  </h2>
                  <p className={`text-sm leading-relaxed max-w-md ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-600'}`}>
                     Access the archive before the public. Secure a generic <span className="text-brand-red font-bold">12% OFF</span> protocol on your first acquisition and receive classified drop alerts.
                  </p>
               </div>

               <div className="grid gap-6 mt-12">
                  {[
                     { icon: Star, title: 'Early Access', desc: 'Shop drops 24h before public.' },
                     { icon: ShieldCheck, title: 'Lifetime Warranty', desc: 'On all tactical gear.' },
                  ].map((item, i) => (
                     <div key={i} className="flex items-start gap-4">
                        <div className={`p-3 rounded-full border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                           <item.icon size={16} className={theme === 'dark' ? 'text-white' : 'text-black'} />
                        </div>
                        <div>
                           <h4 className={`text-xs font-black uppercase tracking-widest ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{item.title}</h4>
                           <p className="text-[10px] text-neutral-500 font-mono mt-1">{item.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            {/* RIGHT: The Input Terminal / Card Reveal */}
            <div className={`p-12 md:p-20 border-t lg:border-t-0 lg:border-l relative flex items-center justify-center ${
                theme === 'dark' ? 'bg-black/20 border-white/5' : 'bg-white/50 border-black/5'
            }`}>
               
               <AnimatePresence mode="wait">
                  {formState === 'idle' && (
                     <MotionDiv 
                        key="form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full max-w-sm space-y-6"
                     >
                        <h3 className={`text-xl font-black uppercase tracking-tight ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Initialize Registration</h3>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                           <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Codename / Name</label>
                              <input 
                                 required
                                 type="text" 
                                 value={formData.name}
                                 onChange={(e) => setFormData({...formData, name: e.target.value})}
                                 className={`w-full p-4 rounded-xl border outline-none font-mono text-xs transition-all ${
                                    theme === 'dark' 
                                    ? 'bg-neutral-900 border-white/10 text-white focus:border-brand-red' 
                                    : 'bg-white border-black/10 text-black focus:border-brand-red'
                                 }`}
                                 placeholder="ENTER NAME"
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Secure Email</label>
                              <input 
                                 required
                                 type="email" 
                                 value={formData.email}
                                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                                 className={`w-full p-4 rounded-xl border outline-none font-mono text-xs transition-all ${
                                    theme === 'dark' 
                                    ? 'bg-neutral-900 border-white/10 text-white focus:border-brand-red' 
                                    : 'bg-white border-black/10 text-black focus:border-brand-red'
                                 }`}
                                 placeholder="USER@DOMAIN.COM"
                              />
                           </div>
                           <div className="space-y-1">
                              <label className="text-[9px] font-bold uppercase tracking-widest text-neutral-500 ml-2">Comms Link (WhatsApp)</label>
                              <input 
                                 required
                                 type="tel" 
                                 value={formData.phone}
                                 onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                 className={`w-full p-4 rounded-xl border outline-none font-mono text-xs transition-all ${
                                    theme === 'dark' 
                                    ? 'bg-neutral-900 border-white/10 text-white focus:border-brand-red' 
                                    : 'bg-white border-black/10 text-black focus:border-brand-red'
                                 }`}
                                 placeholder="+970 59 XXX XXXX"
                              />
                           </div>

                           <button type="submit" className="w-full py-5 bg-brand-red text-white font-black uppercase tracking-[0.2em] rounded-xl hover:bg-red-700 transition-all shadow-lg flex items-center justify-center gap-3 group">
                              Create ID <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                           </button>
                        </form>
                        <p className="text-[8px] text-center text-neutral-500 font-mono">
                           By registering, you agree to receive tactical updates via Email/SMS. Data is encrypted.
                        </p>
                     </MotionDiv>
                  )}

                  {formState === 'submitting' && (
                     <MotionDiv 
                        key="loader"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4"
                     >
                        <Loader className="text-brand-red animate-spin" size={40} />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500 animate-pulse">Encrypting Data...</span>
                     </MotionDiv>
                  )}

                  {formState === 'granted' && (
                     <MotionDiv 
                        key="card"
                        initial={{ rotateY: 90, opacity: 0 }}
                        animate={{ rotateY: 0, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 100, damping: 20 }}
                        className="w-full max-w-sm perspective-1000"
                     >
                        {/* THE DIGITAL CARD */}
                        <div className="relative aspect-[1.6/1] rounded-2xl overflow-hidden shadow-2xl group cursor-pointer border border-white/10">
                           {/* Card Background */}
                           <div className="absolute inset-0 bg-neutral-900">
                              <div className="absolute inset-0 opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                              <div className="absolute inset-0 bg-gradient-to-br from-neutral-800 to-black" />
                              {/* Kufiya Pattern Overlay */}
                              <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-[url('https://cdn.shopify.com/s/files/1/0744/9110/1383/files/51.png?v=1767615734')] bg-cover mix-blend-overlay" />
                           </div>

                           {/* Card Content */}
                           <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                              <div className="flex justify-between items-start">
                                 <span className="text-xs font-black text-white uppercase tracking-widest">PalStyle48 <span className="text-brand-red">ID</span></span>
                                 <Users className="text-white/50" size={20} />
                              </div>
                              
                              <div>
                                 <p className="text-[8px] text-neutral-500 font-mono uppercase mb-1">Assigned To</p>
                                 <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">{formData.name || 'OPERATIVE'}</p>
                                 
                                 <div className="flex items-end justify-between">
                                    <div>
                                       <p className="text-[8px] text-neutral-500 font-mono uppercase mb-1">Access Code (12% OFF)</p>
                                       <div 
                                          onClick={copyCode}
                                          className="flex items-center gap-3 bg-brand-red/20 border border-brand-red/50 px-3 py-1.5 rounded hover:bg-brand-red/30 transition-colors"
                                       >
                                          <code className="text-lg font-black text-brand-red tracking-widest">FAMILY12</code>
                                          {isCopied ? <CheckCircle size={14} className="text-green-500" /> : <Copy size={14} className="text-brand-red" />}
                                       </div>
                                    </div>
                                    <div className="w-12 h-12 bg-white rounded md:block hidden">
                                       {/* Simulated QR */}
                                       <div className="w-full h-full p-1 flex flex-wrap gap-0.5 opacity-80">
                                          {[...Array(16)].map((_, i) => <div key={i} className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`} />)}
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                           
                           {/* Holographic Shine */}
                           <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ backgroundSize: '200% 200%' }} />
                        </div>

                        <div className="mt-6 text-center space-y-2">
                           <p className="text-xs font-bold text-green-500 flex items-center justify-center gap-2">
                              <CheckCircle size={14} /> Membership Active
                           </p>
                           <p className="text-[9px] text-neutral-500">Welcome to the family. Check your email for further instructions.</p>
                        </div>
                     </MotionDiv>
                  )}
               </AnimatePresence>

            </div>
          </div>
       </div>
    </section>
  );
};
