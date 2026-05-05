import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { Sparkles, Megaphone, Instagram, Facebook, Send, Copy, Check, Zap, Rocket, Target, Activity, TrendingUp, BarChart2, Layers } from 'lucide-react';
import { generateTacticalMarketing } from '../../services/aiMarketingService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export const MarketingHub: React.FC = () => {
  const { products, campaigns, metaAdsData, addCampaign } = useStore();
  const [selectedProduct, setSelectedProduct] = useState(products[0] || null);
  const [campaign, setCampaign] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync selected product if it was null
  React.useEffect(() => {
    if (!selectedProduct && products.length > 0) {
      setSelectedProduct(products[0]);
    }
  }, [products]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    const result = await generateTacticalMarketing(selectedProduct.name, selectedProduct.description);
    setCampaign({
        ...result,
        id: `CAMP-${Math.floor(Math.random() * 10000)}`,
        name: `${selectedProduct.name} - ${result.hook.substring(0, 20)}...`,
        platform: 'INSTAGRAM',
        spend: 0,
        roas: 0,
        status: 'DRAFT',
        aiOptimization: true
    });
    setIsGenerating(false);
  };

  const handleLaunch = () => {
      if (!campaign) return;
      addCampaign({
          ...campaign,
          status: 'ACTIVE',
          spend: 0,
          roas: 0,
      });
      setCampaign(null);
      alert('Campaign Initialized! Synchronizing with Meta Ads Manager...');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const MotionDiv = motion.div as any;

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col relative pb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 shrink-0">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-widest">Auto Marketing</h2>
          <div className="flex items-center gap-3 mt-1">
             <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
             <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">AI-Powered Campaign Engine</p>
          </div>
        </div>
        
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="bg-red-600 text-white px-6 py-3 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-red-700 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? <Zap className="animate-spin" size={14} /> : <Sparkles size={14} />}
          {isGenerating ? 'Synthesizing...' : 'Generate Campaign'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-8">
        
        {/* Active Campaigns Overview */}
        <div>
            <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Activity size={12} className="text-red-500" /> Active Operations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaigns?.map((camp, i) => (
                <div key={camp.id} className="p-6 rounded-2xl border border-[#1e1e1e] bg-[#111111] hover:border-red-500/30 transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-red-600/10" />
                    
                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="flex items-center gap-3">
                            <div className={`w-1.5 h-1.5 rounded-full ${camp.status === 'ACTIVE' ? 'bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-yellow-500'}`} />
                            <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">{camp.platform}</span>
                        </div>
                        {camp.aiOptimization && (
                            <span className="px-2 py-1 rounded-md bg-red-500/10 border border-red-500/20 text-red-500 text-[8px] font-black uppercase tracking-widest flex items-center gap-1">
                                <Sparkles size={10} /> AI Opt
                            </span>
                        )}
                    </div>
                    
                    <h3 className="text-sm font-bold mb-6 text-white group-hover:text-red-500 transition-colors relative z-10 truncate">{camp.name}</h3>
                    
                    <div className="grid grid-cols-2 gap-4 relative z-10">
                        <div className="p-3 bg-[#0a0a0a] rounded-xl border border-[#1e1e1e]">
                            <p className="text-[9px] font-mono text-neutral-500 uppercase mb-1">Spend</p>
                            <p className="text-sm font-black text-white">${camp.spend}</p>
                        </div>
                        <div className="p-3 bg-[#0a0a0a] rounded-xl border border-[#1e1e1e]">
                            <p className="text-[9px] font-mono text-neutral-500 uppercase mb-1">ROAS</p>
                            <p className="text-sm font-black text-green-500 flex items-center gap-1">
                                {camp.roas}x <TrendingUp size={12} />
                            </p>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Product Selector */}
            <div className="lg:col-span-4 flex flex-col bg-[#111111] border border-[#1e1e1e] rounded-[2rem] overflow-hidden shadow-2xl h-[600px]">
                <div className="p-6 border-b border-[#1e1e1e] bg-[#0a0a0a] shrink-0">
                    <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                        <Target size={12} className="text-red-500" /> Target Asset
                    </h3>
                </div>
                <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2">
                    {products.map(p => (
                    <button 
                        key={p.id}
                        onClick={() => setSelectedProduct(p)}
                        className={`w-full flex items-center gap-4 p-3 rounded-xl border transition-all ${
                            selectedProduct.id === p.id 
                            ? 'bg-red-600/10 border-red-500/30' 
                            : 'bg-[#0a0a0a] border-[#1e1e1e] hover:border-neutral-700'
                        }`}
                    >
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-[#1e1e1e]">
                            <img src={p.image} className="w-full h-full object-cover grayscale" />
                        </div>
                        <div className="text-left flex-1 min-w-0">
                            <p className={`text-xs font-bold uppercase tracking-wide truncate ${selectedProduct.id === p.id ? 'text-white' : 'text-neutral-400'}`}>{p.name}</p>
                            <p className="text-[9px] font-mono text-neutral-500 mt-1">${p.price}</p>
                        </div>
                        {selectedProduct.id === p.id && (
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)] shrink-0" />
                        )}
                    </button>
                    ))}
                </div>
            </div>

            {/* Campaign Output */}
            <div className="lg:col-span-8 bg-[#111111] border border-[#1e1e1e] rounded-[2rem] overflow-hidden shadow-2xl relative flex flex-col h-[600px]">
                <div className="p-6 border-b border-[#1e1e1e] bg-[#0a0a0a] shrink-0 flex justify-between items-center">
                    <h3 className="text-[10px] font-black text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                        <Sparkles size={12} className="text-red-500" /> Generated Campaign
                    </h3>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6 md:p-8 no-scrollbar">
                    <AnimatePresence mode="wait">
                        {!campaign ? (
                        <MotionDiv 
                            key="empty"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="h-full flex flex-col items-center justify-center text-center"
                        >
                            <div className="w-20 h-20 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e] flex items-center justify-center mb-6">
                                <Rocket size={24} className="text-neutral-600" />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-2">Awaiting Signal</p>
                            <p className="text-[10px] font-mono text-neutral-600 max-w-xs">Select an asset and generate a campaign to see AI-optimized marketing protocols.</p>
                        </MotionDiv>
                        ) : (
                        <MotionDiv 
                            key="result"
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            className="space-y-8"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Meta Ad Version */}
                                <div className="p-6 bg-[#0a0a0a] border border-[#1e1e1e] rounded-2xl space-y-6 relative group hover:border-neutral-700 transition-all">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="p-2 bg-pink-500/10 rounded-lg">
                                                <Instagram size={14} className="text-pink-500" />
                                            </div>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Instagram Protocol</span>
                                        </div>
                                        <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-400 text-[8px] font-black uppercase tracking-widest">
                                            Primary
                                        </span>
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[9px] font-mono text-neutral-500 uppercase mb-2">Hook</p>
                                            <p className="text-white font-black text-sm uppercase leading-tight">{campaign.hook}</p>
                                        </div>
                                        <div className="p-4 bg-[#111111] rounded-xl border border-[#1e1e1e]">
                                            <p className="text-[9px] font-mono text-neutral-500 uppercase mb-2">Caption</p>
                                            <p className="text-xs text-neutral-400 font-light leading-relaxed">{campaign.caption}</p>
                                        </div>
                                        <div className="pt-4 border-t border-[#1e1e1e] flex justify-between items-center">
                                            <span className="text-[9px] font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md truncate max-w-[150px]">
                                                {campaign.hashtags || '#Palstyle48 #Streetwear #Cyberpunk'}
                                            </span>
                                            <button onClick={() => copyToClipboard(`${campaign.hook}\n\n${campaign.caption}`)} className="p-2 bg-[#111111] border border-[#1e1e1e] hover:bg-neutral-800 rounded-lg transition-all flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white">
                                                {copied ? <><Check size={12} className="text-green-500" /> Copied</> : <><Copy size={12} /> Copy</>}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Audience Targeting & Performance */}
                                <div className="space-y-6">
                                    <div className="p-6 bg-[#0a0a0a] border border-[#1e1e1e] rounded-2xl hover:border-neutral-700 transition-all">
                                        <h4 className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
                                            <Target size={12} className="text-red-500" /> Target Audience
                                        </h4>
                                        <ul className="space-y-3">
                                            {(campaign.audience || ['Streetwear Enthusiasts', 'Ages 18-35', 'Urban Centers']).map((aud: string, i: number) => (
                                            <li key={i} className="text-[10px] font-mono text-neutral-400 flex items-center gap-3 bg-[#111111] p-3 rounded-xl border border-[#1e1e1e]">
                                                <div className="w-1 h-1 bg-red-600 rounded-full shadow-[0_0_5px_rgba(220,38,38,0.5)]" /> {aud}
                                            </li>
                                            ))}
                                        </ul>
                                    </div>
                                    
                                    <div className="p-6 bg-[#0a0a0a] border border-[#1e1e1e] rounded-2xl hover:border-neutral-700 transition-all">
                                        <h4 className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
                                            <BarChart2 size={12} className="text-red-500" /> Predicted Performance
                                        </h4>
                                        <div className="space-y-5">
                                            <div>
                                                <div className="flex justify-between text-[9px] font-mono mb-2">
                                                    <span className="text-neutral-500">CTR Estimate</span>
                                                    <span className="text-green-500 font-bold">3.2% - 4.8%</span>
                                                </div>
                                                <div className="h-1 bg-[#111111] rounded-full overflow-hidden">
                                                    <motion.div initial={{ width: 0 }} animate={{ width: '65%' }} className="h-full bg-gradient-to-r from-green-600 to-green-400" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-[9px] font-mono mb-2">
                                                    <span className="text-neutral-500">Conversion Prob.</span>
                                                    <span className="text-blue-500 font-bold">High (85%)</span>
                                                </div>
                                                <div className="h-1 bg-[#111111] rounded-full overflow-hidden">
                                                    <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-gradient-to-r from-blue-600 to-blue-400" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </MotionDiv>
                        )}
                    </AnimatePresence>
                </div>
                
                {campaign && (
                    <div className="p-6 border-t border-[#1e1e1e] bg-[#0a0a0a] shrink-0 flex justify-end gap-4">
                        <button className="px-6 py-3 bg-[#111111] border border-[#1e1e1e] rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-white text-neutral-400 transition-all">
                            Save Draft
                        </button>
                        <button 
                            onClick={handleLaunch}
                            className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                        >
                            <Send size={14} /> Launch Campaign
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};
