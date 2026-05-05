import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Truck, Package, Clock, ShieldCheck, Search, ChevronDown, ChevronUp, MapPin, RefreshCw, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';

const FAQS = [
  { q: "How long does dispatch take?", a: "All orders are processed and dispatched from our Gaza or Istanbul warehouses within 24-48 hours. You will receive a tracking ID immediately upon dispatch." },
  { q: "Is my package insured?", a: "Yes. Every PalStyle48 shipment is fully insured against loss or damage during transit. We guarantee delivery or a full refund." },
  { q: "Do you ship internationally?", a: "We operate a global logistics network covering USA, Europe, GCC, and 150+ countries via DHL Express and FedEx." },
  { q: "What about customs/duties?", a: "For most countries (USA, GCC), duties are included. For EU/UK, local VAT may apply upon arrival depending on your region's regulations." }
];

export const ShippingPage: React.FC = () => {
  const { theme } = useStore();
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingStatus, setTrackingStatus] = useState<'idle' | 'searching' | 'found'>('idle');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if(!trackingInput) return;
    setTrackingStatus('searching');
    setTimeout(() => setTrackingStatus('found'), 1500);
  };

  const MotionDiv = motion.div as any;

  return (
    <div className="min-h-screen bg-core-bg text-core-text pt-32 pb-20">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header */}
        <div className="mb-20 border-b border-core-border pb-8 flex flex-col md:flex-row justify-between items-end gap-6">
           <div>
              <div className="flex items-center gap-3 mb-4">
                 <Globe className="text-brand-red animate-pulse" size={20} />
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-core-sec">Global Operations</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">
                 Logistics <span className="text-brand-red italic">Command</span>
              </h1>
           </div>
           <p className="text-xs font-mono uppercase tracking-widest text-core-sec max-w-sm text-right">
              Ensuring the secure transport of artifacts from origin to your location. 
              Efficiency. Speed. Integrity.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
           
           {/* LEFT: Tracking & Map Visualization */}
           <div className="lg:col-span-7 space-y-8">
              
              {/* Tracking Module */}
              <div className="bg-core-card border border-core-border rounded-3xl p-8 relative overflow-hidden">
                 <h3 className="text-xl font-black uppercase tracking-tight mb-6 flex items-center gap-3">
                    <Search size={20} /> Locate Shipment
                 </h3>
                 <form onSubmit={handleTrack} className="relative z-20">
                    <div className="relative">
                       <input 
                         type="text" 
                         placeholder="ENTER TRACKING ID (Ex: PLS-8492...)" 
                         value={trackingInput}
                         onChange={(e) => setTrackingInput(e.target.value)}
                         className="w-full bg-core-bg border border-core-border rounded-xl p-6 pr-32 text-sm font-mono uppercase focus:border-brand-red outline-none transition-all"
                       />
                       <button 
                         type="submit"
                         className="absolute right-2 top-2 bottom-2 bg-core-text text-core-bg px-6 rounded-lg font-black uppercase tracking-widest text-[10px] hover:bg-brand-red hover:text-white transition-all"
                       >
                         {trackingStatus === 'searching' ? 'Scanning...' : 'Track'}
                       </button>
                    </div>
                 </form>

                 <AnimatePresence>
                    {trackingStatus === 'found' && (
                       <MotionDiv 
                         initial={{ height: 0, opacity: 0 }} 
                         animate={{ height: 'auto', opacity: 1 }} 
                         className="mt-6 pt-6 border-t border-core-border"
                       >
                          <div className="flex items-start gap-4">
                             <div className="p-3 bg-green-500/10 text-green-500 rounded-full">
                                <CheckCircle size={20} />
                             </div>
                             <div>
                                <h4 className="font-bold text-sm uppercase">Status: In Transit</h4>
                                <p className="text-[10px] text-core-sec font-mono mt-1">Last Update: ARRIVED AT SORTING FACILITY // DUBAI HUB</p>
                             </div>
                          </div>
                       </MotionDiv>
                    )}
                 </AnimatePresence>
              </div>

              {/* Interactive Map Visual (Stylized) */}
              <div className="bg-core-card border border-core-border rounded-3xl p-8 h-[400px] relative overflow-hidden flex items-center justify-center group">
                  <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center mix-blend-overlay invert dark:invert-0" />
                  
                  {/* Radar Scan Effect */}
                  <div className="absolute inset-0 w-full h-full animate-[spin_4s_linear_infinite] opacity-10">
                     <div className="w-full h-full bg-gradient-to-t from-brand-red/20 to-transparent" style={{ clipPath: 'polygon(50% 50%, 100% 50%, 100% 0)' }} />
                  </div>

                  {/* Nodes */}
                  <div className="absolute top-[40%] left-[55%]">
                     <div className="relative">
                        <span className="w-3 h-3 bg-brand-red rounded-full absolute animate-ping" />
                        <span className="w-3 h-3 bg-brand-red rounded-full absolute" />
                        <div className="absolute left-6 top-0 bg-black/80 px-2 py-1 rounded border border-white/20 text-[9px] font-black uppercase whitespace-nowrap text-white">
                           Origin: Gaza/Istanbul
                        </div>
                     </div>
                  </div>
              </div>

           </div>

           {/* RIGHT: Info & Guarantees */}
           <div className="lg:col-span-5 space-y-12">
              
              {/* Service Tiers */}
              <div>
                 <h4 className="text-xs font-black uppercase tracking-[0.2em] text-core-sec mb-6">Dispatch Protocols</h4>
                 <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 border border-core-border rounded-2xl bg-core-card">
                       <div className="p-3 bg-core-bg rounded-full"><Truck size={20} /></div>
                       <div className="flex-1">
                          <h5 className="font-bold uppercase text-xs">Standard Secure</h5>
                          <p className="text-[10px] text-core-sec mt-1">7-12 Business Days • Fully Tracked</p>
                       </div>
                       <span className="text-xs font-bold">FREE</span>
                    </div>
                    <div className="flex items-center gap-4 p-4 border border-brand-red/30 rounded-2xl bg-brand-red/5">
                       <div className="p-3 bg-brand-red text-white rounded-full"><Zap size={20} fill="currentColor" /></div>
                       <div className="flex-1">
                          <h5 className="font-bold uppercase text-xs text-brand-red">Priority Express</h5>
                          <p className="text-[10px] text-core-sec mt-1">3-5 Business Days • DHL / FedEx</p>
                       </div>
                       <span className="text-xs font-bold">$15.00</span>
                    </div>
                 </div>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-4">
                 <div className="p-6 bg-core-card border border-core-border rounded-2xl text-center space-y-3 hover:border-brand-red transition-colors">
                    <ShieldCheck className="mx-auto text-core-sec" size={24} />
                    <h5 className="font-black uppercase text-[10px] tracking-widest">100% Insured</h5>
                    <p className="text-[9px] text-core-sec">Full coverage against loss or damage.</p>
                 </div>
                 <div className="p-6 bg-core-card border border-core-border rounded-2xl text-center space-y-3 hover:border-brand-red transition-colors">
                    <RefreshCw className="mx-auto text-core-sec" size={24} />
                    <h5 className="font-black uppercase text-[10px] tracking-widest">Easy Returns</h5>
                    <p className="text-[9px] text-core-sec">30-Day return policy on all artifacts.</p>
                 </div>
              </div>

              {/* FAQ Accordion */}
              <div>
                 <h4 className="text-xs font-black uppercase tracking-[0.2em] text-core-sec mb-6">Frequency Asked Questions</h4>
                 <div className="space-y-2">
                    {FAQS.map((faq, i) => (
                       <div key={i} className="border border-core-border rounded-xl bg-core-card overflow-hidden">
                          <button 
                            onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            className="w-full flex items-center justify-between p-4 text-left"
                          >
                             <span className="text-[10px] font-bold uppercase tracking-wide">{faq.q}</span>
                             {openFaq === i ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                          </button>
                          <AnimatePresence>
                             {openFaq === i && (
                                <MotionDiv 
                                  initial={{ height: 0 }} 
                                  animate={{ height: 'auto' }} 
                                  exit={{ height: 0 }} 
                                  className="overflow-hidden"
                                >
                                   <div className="p-4 pt-0 text-xs leading-relaxed text-core-sec font-light border-t border-core-border/50">
                                      {faq.a}
                                   </div>
                                </MotionDiv>
                             )}
                          </AnimatePresence>
                       </div>
                    ))}
                 </div>
              </div>

           </div>
        </div>
      </div>
    </div>
  );
};

// Helper Icon for status
const CheckCircle = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);