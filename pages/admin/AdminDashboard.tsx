
import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../store/useStore';
import { 
  Activity, Globe, Zap, Cpu, Database, 
  Target, ShoppingBag, BarChart3, Terminal, 
  LayoutGrid, Rocket, ShieldCheck, RefreshCw, Clock,
  Box, Truck, Users, Layers, Network, Video, X,
  ArrowUpRight, TrendingUp, Search, Command, LogOut,
  MessageCircle
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { VeoStudio } from '../../components/VeoStudio';

import { BrandLogo } from '../../components/BrandLogo';

// Lazy Load Modules
const OmniInbox = React.lazy(() => import('./OmniMessages').then(module => ({ default: module.OmniMessages })));
const CustomerDNA = React.lazy(() => import('./CRMSystem').then(module => ({ default: module.CRMSystem })));
const GrowthEngine = React.lazy(() => import('./GrowthMatrix').then(module => ({ default: module.GrowthMatrix })));
const ContentStudio = React.lazy(() => import('./ContentStudio').then(module => ({ default: module.ContentStudio })));
const InventoryHub = React.lazy(() => import('./InventoryManager').then(module => ({ default: module.InventoryManager })));
const CommandCenter = React.lazy(() => import('./SystemConfig').then(module => ({ default: module.SystemConfig })));
const NeuralCore = React.lazy(() => import('./NeuralCore').then(module => ({ default: module.NeuralCore })));
const OrderCommand = React.lazy(() => import('./OrderCommand').then(module => ({ default: module.OrderCommand })));
const GlobalOps = React.lazy(() => import('./GlobalOps').then(module => ({ default: module.GlobalOps })));
const CalendarEmailHub = React.lazy(() => import('./CalendarEmailHub').then(module => ({ default: module.CalendarEmailHub })));
const MasterAgentControl = React.lazy(() => import('./MasterAgentControl').then(module => ({ default: module.MasterAgentControl })));

// Command Palette Component
const CommandPalette = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const [query, setQuery] = useState('');
    const { setDashboardView, theme } = useStore();
    
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                isOpen ? onClose() : null; // This logic is handled by parent, but just in case
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const commands = [
        { id: 'overview', label: 'Neural Core', icon: LayoutGrid },
        { id: 'omni-messages', label: 'Omni Inbox', icon: Command },
        { id: 'crm', label: 'Customer DNA', icon: Users },
        { id: 'growth-matrix', label: 'Growth Engine', icon: BarChart3 },
        { id: 'content-studio', label: 'Content Studio', icon: Video },
        { id: 'inventory', label: 'Inventory Hub', icon: Box },
        { id: 'system-config', label: 'Command Center', icon: Database },
    ].filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

    return (
        <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/60 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <motion.div 
                initial={{ y: -20, scale: 0.95 }} animate={{ y: 0, scale: 1 }} exit={{ y: -20, scale: 0.95 }}
                className={`w-full max-w-xl border rounded-3xl shadow-2xl overflow-hidden ${theme === 'dark' ? 'bg-[#0a0a0a] border-white/10' : 'bg-white border-slate-200'}`}
                onClick={e => e.stopPropagation()}
            >
                <div className={`p-6 border-b flex items-center gap-4 ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
                    <Terminal size={20} className="text-red-600" />
                    <input 
                        autoFocus
                        placeholder="Type a command or search..."
                        className={`bg-transparent border-none outline-none w-full font-mono text-sm ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                    />
                    <div className={`px-2 py-1 rounded text-[10px] font-mono ${theme === 'dark' ? 'bg-white/5 text-neutral-500' : 'bg-slate-100 text-slate-500'}`}>ESC</div>
                </div>
                <div className="max-h-[400px] overflow-y-auto p-2">
                    {commands.map(cmd => (
                        <button 
                            key={cmd.id}
                            onClick={() => { setDashboardView(cmd.id as any); onClose(); }}
                            className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group text-left ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-slate-50'}`}
                        >
                            <div className={`p-2 rounded-xl transition-all ${theme === 'dark' ? 'bg-white/5 group-hover:bg-red-600/20 group-hover:text-red-500' : 'bg-slate-100 group-hover:bg-red-50 group-hover:text-red-600'}`}>
                                <cmd.icon size={18} />
                            </div>
                            <span className={`text-xs font-bold transition-all uppercase tracking-widest ${theme === 'dark' ? 'text-neutral-400 group-hover:text-white' : 'text-slate-500 group-hover:text-slate-900'}`}>{cmd.label}</span>
                        </button>
                    ))}
                    {commands.length === 0 && (
                        <div className="p-8 text-center text-neutral-600 font-mono text-[10px] tracking-widest">NO COMMANDS FOUND</div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

// Neural Background Component
const NeuralBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { theme } = useStore();

    useEffect(() => {
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx = canvas.getContext('2d');
        if(!ctx) return;
        
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        const particles: any[] = [];
        const numParticles = window.innerWidth < 768 ? 50 : 150; // Fewer particles on mobile
        
        for(let i=0; i<numParticles; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.2, // Slower movement for space feel
                vy: (Math.random() - 0.5) * 0.2,
                size: Math.random() * 1.5 + 0.5, // Variable star sizes
                opacity: Math.random() * 0.5 + 0.1 // Variable initial opacity
            });
        }

        let mouseX = 0;
        let mouseY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };
        window.addEventListener('mousemove', handleMouseMove);

        const animate = () => {
            // Subtle gradient background based on theme
            const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            if (theme === 'dark') {
                gradient.addColorStop(0, '#050505');
                gradient.addColorStop(1, '#111111');
            } else {
                gradient.addColorStop(0, '#f8fafc');
                gradient.addColorStop(1, '#f1f5f9');
            }
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw Palstyle48 Logo/Text subtly in the background
            ctx.save();
            ctx.font = '900 12vw "Inter", sans-serif';
            ctx.fillStyle = theme === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(-Math.PI / 12); // Slight rotation
            ctx.fillText('PALSTYLE48', 0, 0);
            ctx.restore();

            // Draw interactive light source (mouse glow)
            if (theme === 'dark') {
                const glow = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 300);
                glow.addColorStop(0, 'rgba(220, 38, 38, 0.05)'); // Subtle red glow
                glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
                ctx.fillStyle = glow;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            // Draw particles (stars)
            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;
                
                // Wrap around screen
                if(p.x < 0) p.x = canvas.width;
                if(p.x > canvas.width) p.x = 0;
                if(p.y < 0) p.y = canvas.height;
                if(p.y > canvas.height) p.y = 0;
                
                // Twinkle effect
                p.opacity += (Math.random() - 0.5) * 0.05;
                if (p.opacity < 0.1) p.opacity = 0.1;
                if (p.opacity > 0.8) p.opacity = 0.8;

                // Interactive repulsion/attraction
                const dx = mouseX - p.x;
                const dy = mouseY - p.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                
                if (dist < 100) {
                    p.x -= dx * 0.01;
                    p.y -= dy * 0.01;
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = theme === 'dark' ? `rgba(255, 255, 255, ${p.opacity})` : `rgba(0, 0, 0, ${p.opacity * 0.5})`;
                ctx.fill();
                
                // Draw connecting lines (constellations)
                particles.forEach((p2, j) => {
                    if(i !== j) {
                        const dx2 = p.x - p2.x;
                        const dy2 = p.y - p2.y;
                        const dist2 = Math.sqrt(dx2*dx2 + dy2*dy2);
                        if(dist2 < 80) {
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(p2.x, p2.y);
                            const lineOpacity = (1 - dist2/80) * 0.15;
                            ctx.strokeStyle = theme === 'dark' ? `rgba(255, 255, 255, ${lineOpacity})` : `rgba(0, 0, 0, ${lineOpacity})`;
                            ctx.stroke();
                        }
                    }
                });
            });
            requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [theme]);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
};

export const AdminDashboard: React.FC = () => {
  const { dashboardView, setDashboardView, theme, fetchShopifyData, simulationMode, toggleSimulationMode } = useStore();
  const [isSyncing, setIsSyncing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    await fetchShopifyData();
    setIsSyncing(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            setIsCommandPaletteOpen(prev => !prev);
        }
        if (e.key === 'Escape') {
            setIsCommandPaletteOpen(false);
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    handleSync(); // Initial sync
    return () => clearInterval(timer);
  }, []);

  const renderView = () => {
    switch (dashboardView) {
        case 'overview': return <NeuralCore />;
        case 'omni-messages': return <OmniInbox />;
        case 'crm': return <CustomerDNA />;
        case 'growth-matrix': return <GrowthEngine />;
        case 'content-studio': return <ContentStudio />;
        case 'inventory': return <InventoryHub />;
        case 'system-config': return <CommandCenter />;
        case 'orders': return <OrderCommand />;
        case 'master-agent': return <MasterAgentControl />;
        case 'calendar-email': return <CalendarEmailHub />;
        default: return <NeuralCore />;
    }
  };

  const getViewTitle = () => {
    switch (dashboardView) {
        case 'overview': return <>Neural <span className="text-red-600 italic">Core</span></>;
        case 'omni-messages': return <>Omni <span className="text-red-600 italic">Inbox</span></>;
        case 'crm': return <>Customer <span className="text-red-600 italic">DNA</span></>;
        case 'growth-matrix': return <>Growth <span className="text-red-600 italic">Engine</span></>;
        case 'content-studio': return <>Content <span className="text-red-600 italic">Studio</span></>;
        case 'inventory': return <>Inventory <span className="text-red-600 italic">Hub</span></>;
        case 'system-config': return <>Command <span className="text-red-600 italic">Center</span></>;
        case 'orders': return <>Order <span className="text-red-600 italic">Command</span></>;
        default: return <>Neural <span className="text-red-600 italic">Core</span></>;
    }
  };

  return (
    <div className={`min-h-screen flex selection:bg-red-600 overflow-hidden font-sans transition-colors duration-300 ${theme === 'dark' ? 'bg-[#1a1a1a] text-white' : 'bg-slate-50 text-slate-900'}`}>
      
      <AnimatePresence>
        {isCommandPaletteOpen && <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`w-20 lg:w-72 border-r flex flex-col p-6 z-40 relative shadow-2xl transition-colors duration-300 ${theme === 'dark' ? 'border-white/10 bg-[#222222]' : 'border-slate-200 bg-white'}`}>
         <div className="flex items-center gap-4 mb-12">
            <div className="w-full flex flex-col items-start justify-start relative overflow-hidden shrink-0">
               <BrandLogo className={`h-8 lg:h-10 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`} />
               <div className="hidden lg:block mt-2 ml-12">
                  <h2 className="text-xs font-black tracking-widest uppercase leading-tight text-red-600">AGENCY OS</h2>
               </div>
            </div>
         </div>

          <nav className="flex-1 space-y-6 overflow-y-auto no-scrollbar pb-12">
            <div>
              <h3 className="px-4 mb-4 text-[9px] font-black tracking-[0.2em] text-neutral-500 uppercase">Mission Control</h3>
              <div className="space-y-1">
                {[
                  { id: 'overview', icon: LayoutGrid, label: 'Neural Core' },
                  { id: 'omni-messages', icon: MessageCircle, label: 'Omni Inbox', highlight: true },
                  { id: 'crm', icon: Users, label: 'Customer DNA' },
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setDashboardView(item.id as any)}
                    className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 relative group ${
                      dashboardView === item.id 
                      ? 'bg-red-600 text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.5)]'
                      : theme === 'dark'
                        ? 'text-neutral-500 hover:text-white hover:bg-white/5'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon size={18} className={item.highlight && dashboardView !== item.id ? 'text-red-500' : ''} />
                    <span className="hidden lg:block text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
                    {item.highlight && dashboardView !== item.id && <div className="w-1.5 h-1.5 bg-red-600 rounded-full absolute right-4 animate-pulse" />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="px-4 mb-4 text-[9px] font-black tracking-[0.2em] text-neutral-500 uppercase">Engines</h3>
              <div className="space-y-1">
                {[
                  { id: 'growth-matrix', icon: BarChart3, label: 'Growth Engine' },
                  { id: 'content-studio', icon: Video, label: 'Content Studio' },
                  { id: 'inventory', icon: ShoppingBag, label: 'Inventory Hub' },
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setDashboardView(item.id as any)}
                    className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 relative group ${
                      dashboardView === item.id 
                      ? 'bg-red-600 text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.5)]'
                      : theme === 'dark'
                        ? 'text-neutral-500 hover:text-white hover:bg-white/5'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="hidden lg:block text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="px-4 mb-4 text-[9px] font-black tracking-[0.2em] text-neutral-500 uppercase">Station</h3>
              <div className="space-y-1">
                {[
                  { id: 'system-config', icon: Database, label: 'Command Center' },
                  { id: 'master-agent', icon: Terminal, label: 'Agent Control' },
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setDashboardView(item.id as any)}
                    className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-300 relative group ${
                      dashboardView === item.id 
                      ? 'bg-red-600 text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.5)]'
                      : theme === 'dark'
                        ? 'text-neutral-500 hover:text-white hover:bg-white/5'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="hidden lg:block text-[9px] font-bold uppercase tracking-widest">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>

         <div className={`mt-auto pt-6 border-t ${theme === 'dark' ? 'border-white/5' : 'border-slate-100'}`}>
            <a 
              href="https://palstyle48.com"
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group ${theme === 'dark' ? 'text-neutral-500 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              <ArrowUpRight size={20} />
              <span className="hidden lg:block text-[10px] font-black uppercase tracking-widest">Back to Store</span>
            </a>
         </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col h-screen overflow-hidden relative transition-colors duration-300 ${theme === 'dark' ? 'bg-[#151515]' : 'bg-slate-50'}`}>
         <NeuralBackground />
         
         <header className={`flex flex-col lg:flex-row justify-between items-start lg:items-center px-8 lg:px-12 py-8 border-b backdrop-blur-xl relative z-20 gap-6 transition-colors duration-300 ${theme === 'dark' ? 'border-white/10 bg-[#222222]/80' : 'border-slate-200 bg-white/80'}`}>
            {/* Palestinian Flag Thin Line */}
            <div className="absolute top-0 left-0 w-full flex h-1.5 z-50">
              <div className="w-1/4 bg-black"></div>
              <div className="w-1/4 bg-white"></div>
              <div className="w-1/4 bg-[#009736]"></div>
              <div className="w-1/4 bg-[#EE2A35]"></div>
            </div>
            
            <div className="flex items-center gap-8 mt-2">
               <div>
                  <div className={`flex items-center gap-3 mb-1 ${theme === 'dark' ? 'opacity-40' : 'text-slate-500'}`}>
                    <Clock size={12} />
                    <span className="text-[9px] font-mono uppercase tracking-widest">{currentTime} // SYSTEM.ONLINE</span>
                  </div>
                  <h1 className="text-3xl lg:text-5xl font-black uppercase tracking-tighter leading-none">
                    {getViewTitle()}
                  </h1>
               </div>
               
               {/* Strategic Status Indicators */}
               <div className={`hidden xl:flex gap-6 border-l pl-8 ${theme === 'dark' ? 'border-white/10' : 'border-slate-200'}`}>
                  <div className="space-y-1">
                     <span className="block text-[8px] font-bold text-neutral-500 uppercase tracking-widest">Market Reach</span>
                     <div className="flex gap-1">
                        {[1,1,1,1,0].map((v, i) => <div key={i} className={`w-3 h-1 rounded-full ${v ? 'bg-red-600' : (theme === 'dark' ? 'bg-white/10' : 'bg-slate-200')}`} />)}
                     </div>
                  </div>
                  <div className="space-y-1">
                     <span className="block text-[8px] font-bold text-neutral-500 uppercase tracking-widest">Neural Load</span>
                     <div className="flex gap-1">
                        {[1,1,0,0,0].map((v, i) => <div key={i} className={`w-3 h-1 rounded-full ${v ? 'bg-blue-600' : (theme === 'dark' ? 'bg-white/10' : 'bg-slate-200')}`} />)}
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="flex items-center gap-3 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
                <button 
                  onClick={() => setIsVideoModalOpen(true)}
                  className="h-10 lg:h-12 px-4 lg:px-6 bg-red-600 text-white rounded-xl font-black text-[8px] lg:text-[9px] tracking-widest uppercase hover:bg-red-700 transition-all flex items-center gap-2 lg:gap-3 shadow-[0_0_30px_rgba(220,38,38,0.3)] whitespace-nowrap"
                >
                  <Video size={14} />
                  Generate Video
                </button>
                <div className={`h-8 lg:h-12 w-[1px] mx-1 lg:mx-2 shrink-0 ${theme === 'dark' ? 'bg-white/10' : 'bg-slate-200'}`} />
                <button 
                  onClick={handleSync}
                  className={`h-10 lg:h-12 px-4 lg:px-6 rounded-xl font-black text-[8px] lg:text-[9px] tracking-widest uppercase transition-all flex items-center gap-2 lg:gap-3 shadow-2xl whitespace-nowrap ${theme === 'dark' ? 'bg-white text-black hover:bg-neutral-200' : 'bg-slate-900 text-white hover:bg-slate-800'}`}
                >
                  <RefreshCw size={14} className={isSyncing ? 'animate-spin' : ''} />
                  {isSyncing ? 'Syncing...' : 'Sync Data'}
                </button>
                <button 
                  onClick={() => { localStorage.removeItem('antigravity_token'); window.location.href = '/#/admin/login'; }}
                  className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl border flex items-center justify-center transition-all shrink-0 ${theme === 'dark' ? 'border-white/10 hover:bg-white/10 text-neutral-400 hover:text-white' : 'border-slate-200 hover:bg-slate-100 text-slate-500 hover:text-slate-900'}`}
                  title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>
         </header>

         <div className="flex-1 overflow-y-auto p-8 lg:p-12 no-scrollbar relative z-10">
            <React.Suspense fallback={
                <div className="flex items-center justify-center h-full text-neutral-500 font-mono text-xs tracking-widest animate-pulse">
                    LOADING MODULE...
                </div>
            }>
                {renderView()}
            </React.Suspense>
         </div>
      </main>

      {/* Video Generation Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#050505] border border-white/10 rounded-[3rem] w-full max-w-6xl max-h-[90vh] overflow-y-auto no-scrollbar relative"
            >
              <button 
                onClick={() => setIsVideoModalOpen(false)}
                className="absolute top-8 right-8 p-3 bg-white/5 hover:bg-red-600 rounded-full text-white transition-all z-50"
              >
                <X size={20} />
              </button>
              <div className="p-8">
                <VeoStudio />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


