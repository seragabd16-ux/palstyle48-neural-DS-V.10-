
import React, { useState, useEffect } from 'react';
import { 
  Zap, ShoppingBag, Users, MessageSquare, 
  TrendingUp, ArrowUpRight, Target, Plus, 
  Video, Package, MessageCircle, Rocket
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';

export const NeuralCore: React.FC = () => {
    const { orders, messages, metaAdsData, setDashboardView, theme } = useStore();
    const [brandConfig, setBrandConfig] = useState<any>(null);

    useEffect(() => {
        fetch('/api/brand/config').then(r => r.json()).then(setBrandConfig);
    }, []);

    const whatsappCount = messages.filter(m => m.platform === 'WHATSAPP').length;
    const activeAds = metaAdsData?.campaigns?.filter((c: any) => c.status === 'active').length || 0;
    
    const stats = [
        { 
            label: 'WhatsApp Threads', 
            value: whatsappCount, 
            icon: MessageCircle, 
            color: 'text-green-500', 
            bg: 'bg-green-500/10',
            trend: '+12%',
            view: 'omni-messages'
        },
        { 
            label: 'Shopify Orders', 
            value: orders?.length || 0, 
            icon: ShoppingBag, 
            color: 'text-red-500', 
            bg: 'bg-red-500/10',
            trend: 'Live',
            view: 'orders'
        },
        { 
            label: 'Active Ad Campaigns', 
            value: activeAds, 
            icon: Target, 
            color: 'text-blue-500', 
            bg: 'bg-blue-500/10',
            trend: metaAdsData?.status === 'CONNECTED' ? 'Live' : 'No Access',
            view: 'growth-matrix'
        },
        { 
            label: 'Instagram Audience', 
            value: '42.8K', 
            icon: Users, 
            color: 'text-pink-500', 
            bg: 'bg-pink-500/10',
            trend: 'Simulated',
            view: 'overview'
        }
    ];

    return (
        <div className="space-y-12">
            {/* Header Branding */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter text-red-600 mb-2">Neural Core</h2>
                    <p className={`text-xs font-mono uppercase tracking-widest ${theme === 'dark' ? 'text-neutral-500' : 'text-slate-500'}`}>
                        {brandConfig?.name || 'PALSTYLE48'} // MISSION CONTROL // {brandConfig?.location || 'ISTANBUL'}
                    </p>
                </div>
                <div className="flex gap-4">
                    <button 
                        onClick={() => setDashboardView('omni-messages')}
                        className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-red-600 hover:text-white transition-all group"
                    >
                        <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                    </button>
                </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        onClick={() => setDashboardView(stat.view as any)}
                        className={`p-8 rounded-[2.5rem] border text-left transition-all hover:scale-[1.02] active:scale-95 group relative overflow-hidden ${
                            theme === 'dark' ? 'bg-[#1a1a1a] border-white/5 hover:border-white/20' : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                        }`}
                    >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all ${stat.bg} ${stat.color} group-hover:scale-110`}>
                            <stat.icon size={28} />
                        </div>
                        <div className="space-y-1">
                            <span className={`text-[10px] font-black uppercase tracking-[0.2em] opacity-50`}>{stat.label}</span>
                            <div className="flex items-baseline gap-3">
                                <h3 className="text-4xl font-black tracking-tighter">{stat.value}</h3>
                                <span className={`text-[10px] font-bold ${stat.color}`}>{stat.trend}</span>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className="absolute top-8 right-8 transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </motion.button>
                ))}
            </div>

            {/* Secondary Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Real-time Order Stream Placeholder */}
                <div className={`p-8 rounded-[3rem] border lg:col-span-2 ${theme === 'dark' ? 'bg-[#111] border-white/5' : 'bg-white border-slate-100'}`}>
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-black uppercase tracking-tighter">Strategic Traffic</h3>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                                <span className="text-[10px] font-bold uppercase tracking-widest opacity-50">Live</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={[]}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <Tooltip 
                                    contentStyle={{ backgroundColor: theme === 'dark' ? '#111' : '#fff', border: 'none', borderRadius: '16px', fontSize: '10px', color: theme === 'dark' ? '#fff' : '#000' }}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey="revenue" 
                                    stroke="#dc2626" 
                                    fillOpacity={1} 
                                    fill="url(#colorRev)" 
                                    strokeWidth={4}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <h3 className="text-xl font-black uppercase tracking-tighter px-4">Neural Actions</h3>
                    <div className="space-y-3">
                        {[
                            { label: 'New Campaign', icon: Rocket, color: 'hover:bg-blue-600', view: 'growth-matrix' },
                            { label: 'Create Post', icon: Video, color: 'hover:bg-pink-600', view: 'content-studio' },
                            { label: 'Inventory Audit', icon: Package, color: 'hover:bg-orange-600', view: 'inventory' },
                            { label: 'Human Handoff', icon: MessageSquare, color: 'hover:bg-green-600', view: 'omni-messages' },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={() => setDashboardView(action.view as any)}
                                className={`w-full group flex items-center justify-between p-6 rounded-2xl border transition-all ${
                                    theme === 'dark' ? 'bg-[#1a1a1a] border-white/5 hover:border-white/20' : 'bg-white border-slate-200'
                                } ${action.color} hover:text-white`}
                            >
                                <div className="flex items-center gap-4">
                                    <action.icon size={20} className="opacity-50 group-hover:opacity-100" />
                                    <span className="text-xs font-black uppercase tracking-widest">{action.label}</span>
                                </div>
                                <Plus size={16} className="opacity-0 group-hover:opacity-100 transition-all scale-0 group-hover:scale-100" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
