import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, ShoppingBag, Globe, MessageCircle, BarChart3, AlertCircle, CheckCircle2, Share2, Layers, Plus, ChevronRight, X, ExternalLink, MessageSquare, Instagram, Megaphone, FileText, Image as ImageIcon, Sparkles, Cpu, Fingerprint, Activity, Network, Key } from 'lucide-react';

interface AdMetrics {
  impressions: number;
  cpm: number;
  cpc: number;
  roas: number;
  campaigns: Array<{ id: string, name: string, spend: number, return: number, status: string }>;
}

export const OmniNexus: React.FC = () => {
  const { syncPlatform, simulationMode, toggleSimulationMode } = useStore();
  const [localPlatforms, setLocalPlatforms] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Meta Dashboards
  const [activeMetaTab, setActiveMetaTab] = useState<'ads' | 'instagram' | 'messages'>('ads');
  const [metaMetrics, setMetaMetrics] = useState<AdMetrics | null>(null);

  const fetchPlatforms = async () => {
    try {
      const res = await fetch('/api/platforms');
      const data = await res.json();
      
      const defaults = [
        { id: 'shopify', name: 'Shopify Admin API', platform: 'shopify', category: 'ecommerce', status: 'active', lastSync: 'Verified via Token', scopes: ['read_products', 'read_orders', 'read_customers', 'read_analytics'], protocol: 'REST / GraphQL' },
        { id: 'openai', name: 'OpenAI (GPT-4o)', platform: 'openai', category: 'neural', status: 'disconnected', lastSync: 'Never', scopes: ['chat', 'completions', 'assistants'], protocol: 'MCP Core' },
        { id: 'anthropic', name: 'Anthropic Claude', platform: 'anthropic', category: 'neural', status: 'disconnected', lastSync: 'Never', scopes: ['messages', 'tools'], protocol: 'MCP Core' },
        { id: 'meta', name: 'Meta Ecosystem', platform: 'meta', category: 'social', status: 'disconnected', lastSync: 'Never', scopes: ['ads_management', 'instagram_basic', 'pages_read_engagement'], protocol: 'OAuth 2.0 / Graph API' },
        { id: 'tiktok', name: 'TikTok for Business', platform: 'tiktok', category: 'social', status: 'disconnected', lastSync: 'Never', scopes: ['video.list', 'ad.analytics'], protocol: 'OAuth 2.0' },
        { id: 'google', name: 'Google Cloud & Mail', platform: 'google', category: 'workflow', status: 'disconnected', lastSync: 'Never', scopes: ['gmail.send', 'drive.readonly'], protocol: 'OAuth 2.0' },
        { id: 'canva', name: 'Canva Design API', platform: 'canva', category: 'workflow', status: 'disconnected', lastSync: 'Never', scopes: ['asset:read', 'design:create'], protocol: 'OAuth 2.0' },
        { id: 'notion', name: 'Notion Workspace API', platform: 'notion', category: 'workflow', status: 'disconnected', lastSync: 'Never', scopes: ['databases:read', 'pages:create'], protocol: 'OAuth 2.0' }
      ];

      const merged = defaults.map(d => {
        const found = data.find((p: any) => p.name === d.platform);
        if (found) {
            return { ...d, status: found.isConnected ? 'active' : 'disconnected', lastSync: found.lastSync || 'Just now' };
        }
        return d;
      });

      setLocalPlatforms(merged);

      if (merged.find(p => p.platform === 'meta' && p.status === 'active')) {
          fetchMetaMetrics();
      }

    } catch (e) {
      console.error(e);
    }
  };

  const fetchMetaMetrics = async () => {
      try {
          const res = await fetch('/api/growth/campaigns');
          if (res.ok) {
              const data = await res.json();
              setMetaMetrics(data);
          }
      } catch (e) {}
  };

  useEffect(() => {
    fetchPlatforms();

    // Listen for OAuth messages
    const handleMessage = (event: MessageEvent) => {
        if (event.data?.type === 'OAUTH_SUCCESS') {
            console.log("OAuth Success for", event.data.provider);
            fetchPlatforms();
        }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleConnect = async (platform: string) => {
      if (['openai', 'anthropic', 'shopify'].includes(platform)) {
          alert('Configured via Environment Variables (.env) or Settings menu.');
          return;
      }
      const width = 600, height = 700;
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;
      window.open(`/api/auth/${platform}`, `${platform}_oauth`, `width=${width},height=${height},top=${top},left=${left}`);
  };

  const getIcon = (platform: string) => {
      switch(platform) {
          case 'shopify': return <ShoppingBag className="text-green-500" />;
          case 'openai': return <Sparkles className="text-white" />;
          case 'anthropic': return <Cpu className="text-amber-500" />;
          case 'meta': return <Network className="text-blue-500" />;
          case 'tiktok': return <div className="text-pink-500 font-black text-xl">♪</div>;
          case 'instagram': return <Instagram className="text-pink-500" />;
          case 'google': return <Megaphone className="text-blue-400" />;
          case 'notion': return <FileText className="text-neutral-300" />;
          case 'canva': return <ImageIcon className="text-cyan-400" />;
          default: return <Layers />;
      }
  };

  const isMetaActive = localPlatforms.find(p => p.platform === 'meta' && p.status === 'active');
  
  const filteredPlatforms = activeCategory === 'all' 
    ? localPlatforms 
    : localPlatforms.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-10 pb-20">
      
      {/* Simulation Banner */}
      {simulationMode && (
         <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-amber-500/10 border border-amber-500/30 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6"
         >
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-500">
                    <Cpu size={24} className="animate-pulse" />
                </div>
                <div>
                    <h3 className="text-[12px] font-black uppercase tracking-widest text-amber-500 mb-1">Neural Simulation Active</h3>
                    <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest max-w-sm">
                        Displaying synthesized datasets for Meta Ads, Shopify Orders, and WhatsApp Messages to ensure system uptime while real API streams are being stabilized.
                    </p>
                </div>
            </div>
            <button 
                onClick={toggleSimulationMode}
                className="px-6 py-3 bg-amber-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-amber-700 transition-all shadow-xl whitespace-nowrap"
            >
                Switch to Production Link
            </button>
         </motion.div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
            <div className="flex items-center gap-3 mb-2">
                <Network className="text-blue-500" size={32} />
                <h2 className="text-4xl font-black uppercase tracking-tighter">Omni Nexus</h2>
            </div>
            <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest max-w-xl leading-relaxed">
                Central integration hub for all sub-systems, APIs, and Neural Engine Models (MCP). Manage authentication, scopes, and API keys securely across the Palstyle OS.
            </p>
        </div>
        
        <div className="flex bg-black/40 border border-white/10 p-1 rounded-2xl w-fit">
            {[
                { id: 'all', label: 'All Systems' },
                { id: 'ecommerce', label: 'Commerce' },
                { id: 'social', label: 'Social & Ads' },
            ].map(cat => (
                <button 
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeCategory === cat.id ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-white'
                    }`}
                >
                    {cat.label}
                </button>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
        {filteredPlatforms.map((node, i) => (
          <motion.div 
            key={node.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`p-6 md:p-8 rounded-[2rem] border transition-all group relative overflow-hidden flex flex-col ${
                node.status === 'active' 
                    ? 'border-white/10 bg-neutral-900/30 backdrop-blur-md shadow-[0_0_40px_rgba(34,197,94,0.05)]' 
                    : 'border-white/5 bg-black/40 hover:border-white/10'
            }`}
          >
            {/* Background Glow */}
            <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-10 transition-all ${
                node.status === 'active' ? 'bg-green-500 opacity-20' : 'bg-neutral-500'
            }`} />

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                    node.status === 'active' ? 'bg-white/10' : 'bg-white/5 grayscale'
                }`}>
                    {getIcon(node.platform)}
                </div>
                <div className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-2 ${
                    node.status === 'active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/20'
                }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${node.status === 'active' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]' : 'bg-neutral-500'}`} />
                    {node.status === 'active' ? 'Connected' : 'Offline'}
                </div>
            </div>

            <div className="relative z-10 flex-1">
                <h3 className="text-xl font-black tracking-tighter uppercase mb-1">{node.name}</h3>
                
                <div className="flex items-center gap-4 mb-6">
                    <span className="text-[9px] font-mono text-neutral-500 uppercase flex items-center gap-1">
                        <Activity size={10} /> {node.protocol}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase flex items-center gap-1">
                        <Fingerprint size={10} /> {node.id.toUpperCase()}_ID
                    </span>
                </div>

                <div className="space-y-2 mb-8">
                    <p className="text-[8px] font-black uppercase tracking-widest text-neutral-600 mb-1">Requested Scopes / Capabilities</p>
                    <div className="flex flex-wrap gap-1.5">
                        {node.scopes.map((scope: string) => (
                            <span key={scope} className="px-2 py-1 bg-white/5 border border-white/5 rounded-md text-[9px] font-mono text-neutral-400">
                                {scope}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10 mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                {node.status === 'active' ? (
                    <>
                        <div className="text-[9px] font-mono text-green-500 flex items-center gap-2">
                            <Key size={12} /> API KEY ACTIVE
                        </div>
                        <button className="text-[10px] font-black uppercase tracking-widest text-white/50 hover:text-white transition-all bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl">
                            Configure
                        </button>
                    </>
                ) : (
                    <button 
                        onClick={() => handleConnect(node.platform)}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-[10px] font-black uppercase tracking-widest text-white transition-all flex items-center justify-center gap-2"
                    >
                        Initialize Connection <ExternalLink size={12} />
                    </button>
                )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
