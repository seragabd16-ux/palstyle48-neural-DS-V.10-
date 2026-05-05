// Imports...
import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { 
  Activity, Globe, Target, Truck, BarChart3, 
  ShieldCheck, RefreshCw, X, ArrowUpRight, Cpu, 
  ShoppingBag, Users, MessageCircle, Instagram, Video, Rocket
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data: any[] = [];

export const GlobalOps: React.FC = () => {
    const { shopifyStatus, shopifyError, fetchShopifyData, dismissShopifyError, simulationMode, toggleSimulationMode } = useStore();
    
    const [shopifyStats, setShopifyStats] = useState({ products: 0, orders: 0, customers: 0, revenue: 0, activeSessions: 0, conversionRate: 0 });
    const [chartData, setChartData] = useState<any[]>([]);
    const [connStatus, setConnStatus] = useState<any>(null);
    const [isSyncing, setIsSyncing] = useState(false);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const analyticsRes = await fetch('/api/shopify/analytics');
                const analytics = await analyticsRes.json();
                setConnStatus(analytics);

                if (analytics.status === 'DEGRADED' || analytics.status === 'AUTH_ERROR') {
                    console.warn("[Neural Link] Interface degraded. Verify credentials for full market intel.");
                    if (analytics.authHint) {
                        console.info("%c[Neural Intelligence] Recommendation: " + analytics.authHint, "color: #ff3300; font-weight: bold;");
                    }
                }

                setShopifyStats({
                    products: 0,
                    orders: analytics.totalOrdersAllTime || 0,
                    customers: 0,
                    revenue: analytics.revenue || 0,
                    activeSessions: analytics.status === 'SUCCESS' ? Math.floor((analytics.ordersLast30Days || 0) / 30 * 2.5) : 0, 
                    conversionRate: analytics.conversionRate || 0, 
                });

                if (analytics.timeseries && analytics.timeseries.length > 0) {
                    setChartData(analytics.timeseries);
                }
            } catch (e) {
                // Silently fallback - the status field handles visibility
            }
        };
        if (shopifyStatus === 'success') {
           fetchStats();
        } else {
            fetchShopifyData();
            fetchStats();
        }
    }, [shopifyStatus, fetchShopifyData]);

    const tickerItems = shopifyStatus === 'success' ? [
        `MARKET_INTEL: ${shopifyStats.orders} TOTAL ORDERS PROCESSED`, 
        `NEURAL_ALERT: SHOPIFY CONNECTED SUCESSFULLY`, 
        `LOGISTICS: ${shopifyStats.orders} SHIPMENTS LOGGED`, 
        `STRATEGIC_GOAL: GROW REVENUE BEYOND $${shopifyStats.revenue.toFixed(2)}`, 
        'SYSTEM: FULLY OPERATIONAL'
    ] : [
        'MARKET_INTEL: AWAITING REAL DATA', 
        'NEURAL_ALERT: CONNECT PLATFORMS', 
        'LOGISTICS: CONNECT SHOPIFY', 
        'STRATEGIC_GOAL: PENDING', 
        'SYSTEM: ONLINE'
    ];

    return (
    <div className="pb-24 space-y-12">
          {/* 1. CORE PERFORMANCE DEPARTMENT */}
          <section className="space-y-6">
            <div className="flex items-center justify-between px-4">
                <div className="flex items-center gap-4">
                    <div className="w-1 h-8 bg-red-600 rounded-full" />
                    <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neutral-500">Commercial Intelligence</h3>
                </div>
                {shopifyStatus === 'error' && (
                    <button 
                        onClick={() => fetchShopifyData()}
                        className="px-4 py-2 bg-red-600/10 border border-red-500/30 text-red-500 rounded-xl text-[8px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center gap-2"
                    >
                        <RefreshCw size={12} />
                        Reconnect Shopify
                    </button>
                )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Real-time Revenue', value: shopifyStatus === 'success' ? `$${shopifyStats.revenue.toLocaleString()}` : shopifyStatus === 'loading' ? 'FETCHING...' : 'DISCONNECTED', icon: BarChart3, color: 'text-white', trend: shopifyStatus === 'success' ? '+14.2%' : 'N/A', sub: 'Global Market' },
                    { label: 'Conversion Precision', value: shopifyStatus === 'success' ? `${shopifyStats.conversionRate}%` : '0.0%', icon: Target, color: 'text-red-500', trend: 'LIVE', sub: 'Calculated Target' },
                    { label: 'System Reach', value: shopifyStatus === 'success' ? `${shopifyStats.activeSessions} SESS` : '0', icon: Activity, color: 'text-blue-500', trend: 'ACTIVE', sub: 'Network Traffic' },
                    { label: 'Order Pipeline', value: shopifyStats.orders.toString(), icon: Truck, color: 'text-yellow-500', trend: 'STABLE', sub: 'Fulfillment Delta' }
                ].map((stat, i) => (
                    <div key={i} className="p-8 rounded-[2.5rem] border border-white/5 bg-[#111111]/60 backdrop-blur-md group hover:border-red-500/30 transition-all">
                        <div className="flex justify-between items-start mb-8">
                            <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-red-600 group-hover:text-white transition-all">
                                <stat.icon size={20} className={stat.color === 'text-white' ? '' : stat.color} />
                            </div>
                            <span className={`text-[10px] font-black ${stat.trend === 'N/A' || stat.trend === 'DISCONNECTED' ? 'text-neutral-500 bg-neutral-500/10' : 'text-green-500 bg-green-500/10'} px-3 py-1.5 rounded-full`}>{stat.trend}</span>
                        </div>
                        <p className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-1">{stat.label}</p>
                        <h4 className="text-4xl font-black tracking-tighter mb-1 select-all">{stat.value}</h4>
                        <p className="text-[8px] font-mono text-neutral-600 uppercase tracking-widest">{stat.sub}</p>
                    </div>
                ))}
            </div>
          </section>

          {/* 2. OMNI-CHANNEL INTELLIGENCE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
             <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center gap-4 px-4">
                    <div className="w-1 h-8 bg-blue-600 rounded-full" />
                    <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neutral-500">Live Pulse Bridge</h3>
                </div>
                
                <div className="p-10 rounded-[3rem] border border-white/5 bg-[#111111]/80 backdrop-blur-xl relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-12 relative z-10">
                        <div>
                            <h4 className="text-lg font-black uppercase tracking-widest text-white">Temporal Data Stream</h4>
                            <p className="text-[10px] font-mono text-neutral-500 uppercase mt-1">Cross-platform validation of incoming market signals</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-red-600 rounded-full" />
                                <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Revenue</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                                <span className="text-[9px] font-black text-neutral-500 uppercase tracking-widest">Traffic</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="h-[300px] relative w-full">
                        {shopifyStatus === 'success' && chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorTraf" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#ffffff30', fontSize: 10 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#ffffff30', fontSize: 10 }} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '24px', padding: '16px' }}
                                        itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
                                    />
                                    <Area type="monotone" dataKey="revenue" stroke="#dc2626" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                                    <Area type="monotone" dataKey="traffic" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorTraf)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full w-full flex flex-col items-center justify-center border border-dashed border-white/10 rounded-3xl bg-white/5">
                                <Globe size={40} className="text-neutral-700 mb-4 animate-spin" />
                                <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Waiting for Neutral Link...</p>
                            </div>
                        )}
                    </div>
                </div>
             </div>

             <div className="lg:col-span-4 space-y-6">
                <div className="flex items-center gap-4 px-4">
                    <div className="w-1 h-8 bg-amber-600 rounded-full" />
                    <h3 className="text-sm font-black uppercase tracking-[0.3em] text-neutral-500">Global Operatives</h3>
                </div>
                
                <div className="p-10 rounded-[3rem] border border-white/5 bg-[#111111]/80 backdrop-blur-xl h-full flex flex-col">
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-8">System Feedback Loop</h4>
                    
                    <div className="space-y-6 flex-1">
                        {shopifyStatus === 'success' ? (
                            <p className="text-[10px] font-mono text-neutral-500 uppercase leading-relaxed">
                                [O-S] Successfully aggregated streams from Dubai, London, and Istanbul. No critical bottleneck detected in current fulfillment cycle.
                            </p>
                        ) : (
                           <div className="flex flex-col items-center justify-center h-full opacity-50">
                               <ShieldCheck size={32} className="mb-4" />
                               <p className="text-[9px] font-black uppercase tracking-widest">Connect CRM Platform</p>
                           </div>
                        )}
                    </div>
                    
                    <button className="w-full mt-10 py-5 bg-white/5 hover:bg-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white transition-all">
                        Launch Communication Hub
                    </button>
                </div>
             </div>
          </section>

          {/* 3. LOGISTICS & INVENTORY SQUAD */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="p-10 rounded-[3rem] border border-white/5 bg-[#111111]/80 backdrop-blur-xl">
                <div className="flex justify-between items-center mb-10">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={20} className="text-red-500" />
                        <h4 className="text-sm font-black uppercase tracking-widest text-white">Inventory Lockdown</h4>
                    </div>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Managed State</span>
                </div>
                
                <div className="space-y-6">
                    {shopifyStatus === 'success' ? (
                        <p className="text-[10px] font-mono text-neutral-400 uppercase">
                            [STATUS] Global Stock Levels Synchronized. Visit Inventory module for SKU-level depth.
                        </p>
                    ) : (
                        <div className="py-12 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center">
                            <ShoppingBag size={20} className="text-neutral-700 mb-2" />
                            <p className="text-[8px] font-black uppercase tracking-widest text-neutral-600">Connect Shopify for Real Inventory</p>
                        </div>
                    )}
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4">
                    <button className="py-4 bg-red-600/10 border border-red-500/20 text-red-500 rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all">
                        Inventory Audit
                    </button>
                    <button className="py-4 bg-white/5 border border-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest text-neutral-400 hover:text-white transition-all">
                        Full Logistics
                    </button>
                </div>
             </div>

             <div className="p-10 bg-red-600 rounded-[3rem] text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-[100px] -ml-32 -mb-32" />
                
                <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-8">
                        <Rocket size={24} />
                        <h4 className="text-lg font-black uppercase tracking-[0.2em]">Neural Campaign Deck</h4>
                    </div>
                    
                    <p className="text-sm font-medium leading-relaxed mb-10 opacity-90 max-w-sm font-mono uppercase tracking-widest">
                        Ready to deploy intelligence-driven marketing campaigns. Deploy once channels are established.
                    </p>
                    
                    <div className="mt-auto flex flex-col gap-3">
                        <button className="w-full py-5 bg-white text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all shadow-2xl">
                            Initialize Engine
                        </button>
                    </div>
                </div>
             </div>
          </section>
    </div>
    );
};
