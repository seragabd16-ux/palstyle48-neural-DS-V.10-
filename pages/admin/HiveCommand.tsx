
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, Globe, MessageSquare, Terminal, Search, TrendingUp, BarChart3, ShieldAlert, Activity, Network, Target } from 'lucide-react';
import { scanGlobalTrends } from '../../services/aiHiveService';
import { useStore } from '../../store/useStore';

export const HiveCommand: React.FC = () => {
  const { aiAgents } = useStore();
  const [activeTab, setActiveTab] = useState<'swarm' | 'scanner' | 'analytics'>('swarm');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<any>(null);
  const [logs, setLogs] = useState<string[]>([
    '>> SYSTEM: INITIALIZING NEURAL NETWORK...',
    '>> HERMES: INTERCEPTED 4 CUSTOMER QUERIES',
    '>> ATHENA: OPTIMIZING AD SPEND ACROSS META',
    '>> ARES: MONITORING COMPETITOR PRICING',
  ]);

  const MotionDiv = motion.div as any;

  useEffect(() => {
    const interval = setInterval(() => {
      const newLogs = [
        '>> NETWORK: RECALIBRATING WEIGHTS',
        '>> HERMES: AUTO-REPLIED TO WHATSAPP TICKET #4092',
        '>> ATHENA: SHIFTED $120 FROM TIKTOK TO INSTAGRAM',
        '>> SYSTEM: SECURITY SCAN COMPLETE - 0 THREATS',
        '>> ARES: DETECTED TREND SPIKE IN "MINIMALIST HOODIES"',
      ];
      setLogs(prev => {
        const updated = [newLogs[Math.floor(Math.random() * newLogs.length)], ...prev];
        return updated.slice(0, 8);
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleDeepScan = async () => {
    setIsScanning(true);
    const data = await scanGlobalTrends("USA, Gulf, and Turkey markets");
    setReport(data);
    setIsScanning(false);
  };

  return (
    <div className="space-y-10 pb-32">
      {/* Visual Header */}
      <div className="relative h-48 rounded-[3rem] overflow-hidden bg-neutral-900 border border-white/5 flex items-center px-12 group">
         <div className="absolute inset-0 opacity-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
         <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-red-600/20 to-transparent group-hover:from-red-600/30 transition-all duration-700" />
         <div className="absolute -right-20 -top-20 w-64 h-64 bg-red-600/10 rounded-full blur-[100px]" />
         
         <div className="relative z-10">
            <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center border border-red-500/30">
                    <Cpu size={24} className="text-red-500" />
                </div>
                <div>
                    <h2 className="text-4xl lg:text-5xl font-black text-white uppercase tracking-tighter">The AI <span className="text-red-600 italic">Hive</span></h2>
                    <p className="text-neutral-500 font-mono text-[10px] tracking-[0.5em] uppercase mt-1 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Autonomous Brand Command // v4.0
                    </p>
                </div>
            </div>
         </div>
         <div className="ml-auto hidden lg:flex gap-12 relative z-10">
            <div className="text-center p-4 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md">
               <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-1 flex items-center gap-2 justify-center">
                   <Activity size={10} className="text-red-500" /> Decisions / Hour
               </p>
               <p className="text-3xl font-black text-white">0</p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-black/40 border border-white/5 backdrop-blur-md">
               <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-1 flex items-center gap-2 justify-center">
                   <Target size={10} className="text-green-500" /> Ad Efficiency
               </p>
               <p className="text-3xl font-black text-green-500">N/A</p>
            </div>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Swarm Status & Logs */}
        <div className="lg:col-span-1 space-y-8">
           <div className="p-8 rounded-[2.5rem] border border-white/10 bg-zinc-800/20 backdrop-blur-md">
               <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                   <Network size={14} className="text-red-500" /> Neural Swarm Status
               </h3>
               <div className="space-y-4">
                  {aiAgents.map(agent => (
                    <div key={agent.id} className="bg-black/40 border border-white/5 p-5 rounded-2xl flex flex-col gap-4 group hover:border-white/20 transition-all relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                      <div className="flex items-center justify-between relative z-10">
                        <div className="flex items-center gap-4">
                           <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                               agent.status === 'online' ? 'bg-green-500' : 
                               agent.status === 'thinking' ? 'bg-blue-500' : 'bg-neutral-500'
                           } shadow-[0_0_15px_rgba(255,255,255,0.3)]`} />
                           <div>
                              <p className="text-xs font-black text-white uppercase tracking-widest">{agent.name}</p>
                              <p className="text-[9px] text-neutral-500 font-mono">{agent.role}</p>
                           </div>
                        </div>
                        <span className={`text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${
                            agent.status === 'online' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                            agent.status === 'thinking' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 
                            'bg-neutral-500/10 text-neutral-500 border border-neutral-500/20'
                        }`}>
                            {agent.status}
                        </span>
                      </div>
                      
                      {agent.suggestion && (
                          <div className="p-4 bg-white/5 rounded-xl border border-white/5 relative z-10">
                              <p className="text-[9px] text-red-500 font-black uppercase tracking-widest mb-2 flex items-center gap-2">
                                  <Zap size={10} /> Neural Insight
                              </p>
                              <p className="text-[10px] text-neutral-300 leading-relaxed italic">"{agent.suggestion}"</p>
                          </div>
                      )}
                    </div>
                  ))}
               </div>
           </div>

           <div className="p-8 rounded-[2.5rem] border border-white/10 bg-zinc-800/20 backdrop-blur-md">
               <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                   <Terminal size={14} className="text-red-500" /> System Logs
               </h3>
               <div className="space-y-3 font-mono text-[9px] opacity-70 h-[200px] overflow-hidden relative">
                   <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#151515] to-transparent z-10" />
                   <AnimatePresence>
                       {logs.map((log, i) => (
                           <motion.div 
                               key={log + i}
                               initial={{ opacity: 0, x: -10 }}
                               animate={{ opacity: 1, x: 0 }}
                               exit={{ opacity: 0 }}
                               className="flex gap-3 border-l border-red-600/30 pl-3 py-1"
                           >
                               <span className="text-neutral-500 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                               <span className={log.includes('HERMES') ? 'text-blue-400' : log.includes('ATHENA') ? 'text-purple-400' : log.includes('ARES') ? 'text-orange-400' : 'text-neutral-300'}>{log}</span>
                           </motion.div>
                       ))}
                   </AnimatePresence>
               </div>
           </div>
        </div>

        {/* Right Column: Tactical Scanner & Global News Bridge */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-black border border-white/10 rounded-[3rem] p-10 min-h-[600px] relative overflow-hidden flex flex-col shadow-2xl">
              <div className="flex items-center justify-between mb-10 relative z-10">
                 <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] flex items-center gap-3">
                    <Globe size={18} className="text-red-600" /> Global Market Intelligence
                 </h3>
                 <button 
                  onClick={handleDeepScan}
                  disabled={isScanning}
                  className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all rounded-2xl flex items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                 >
                    {isScanning ? <Zap className="animate-spin" size={14} /> : <Search size={14} />}
                    {isScanning ? 'Syncing...' : 'Deep Scan Markets'}
                 </button>
              </div>

              <div className="relative flex-1 flex flex-col z-10">
                {isScanning ? (
                  <div className="space-y-6 pt-12 flex-1">
                    {[1,2,3,4,5].map(i => (
                        <div key={i} className="h-8 bg-white/5 rounded-xl animate-pulse" style={{animationDelay: `${i*0.1}s`, width: `${Math.random() * 40 + 60}%`}} />
                    ))}
                    <div className="flex flex-col items-center justify-center mt-20">
                        <div className="w-16 h-16 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin mb-6" />
                        <p className="text-center text-red-500 font-mono text-[10px] tracking-[0.5em] animate-pulse">ESTABLISHING SATELLITE LINK...</p>
                    </div>
                  </div>
                ) : report ? (
                  <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 flex-1">
                    <div className="p-8 bg-red-900/10 border border-red-500/20 rounded-[2rem] relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-1 h-full bg-red-600" />
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-red-500 mb-4 flex items-center gap-2">
                           <ShieldAlert size={12} /> Executive Summary
                       </h4>
                       <p className="text-base text-neutral-300 leading-relaxed italic font-light">"{report.analysis}"</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       <div className="p-6 bg-neutral-900/50 border border-white/5 rounded-[2rem] hover:border-white/20 transition-all">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                              <TrendingUp size={16} className="text-green-500" />
                          </div>
                          <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-2">Top Opportunity</p>
                          <p className="text-sm text-white font-black">UAE - Premium Minimalist Trend</p>
                          <p className="text-[10px] font-mono text-neutral-400 mt-3 border-t border-white/5 pt-3">Confidence: 92%</p>
                       </div>
                       <div className="p-6 bg-neutral-900/50 border border-white/5 rounded-[2rem] hover:border-white/20 transition-all">
                          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                              <BarChart3 size={16} className="text-blue-500" />
                          </div>
                          <p className="text-[9px] text-neutral-500 uppercase font-black tracking-widest mb-2">Ad Strategy</p>
                          <p className="text-sm text-white font-black">Brutalist Visuals / US West Coast</p>
                          <p className="text-[10px] font-mono text-neutral-400 mt-3 border-t border-white/5 pt-3">Est. ROI: 3.4x</p>
                       </div>
                    </div>
                    
                    <div className="mt-auto pt-6">
                        <button className="w-full py-4 bg-red-600/10 text-red-500 border border-red-600/30 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                            Deploy Counter-Measures
                        </button>
                    </div>
                  </MotionDiv>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center opacity-20">
                    <div className="relative">
                        <Globe size={120} strokeWidth={0.5} className="animate-[spin_20s_linear_infinite]" />
                        <div className="absolute inset-0 border border-white/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                    </div>
                    <p className="mt-8 text-[12px] font-mono tracking-[1em] text-white">RADAR_STANDBY</p>
                  </div>
                )}
              </div>

              {/* Decorative Scan Lines */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.05] z-0">
                 <div className="w-full h-[2px] bg-red-500 absolute top-1/4 animate-scan shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                 <div className="w-full h-[1px] bg-white absolute top-2/4 animate-scan" style={{animationDelay: '1s'}} />
                 <div className="w-full h-[1px] bg-white absolute top-3/4 animate-scan" style={{animationDelay: '2s'}} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
