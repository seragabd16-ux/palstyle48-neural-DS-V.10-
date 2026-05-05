
import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { motion } from 'framer-motion';
import { 
  BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight, 
  DollarSign, ShoppingCart, Users, Target, PieChart,
  Activity, Zap, Globe, Filter, Download
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, PieChart as RePieChart, Pie, LineChart, Line, Legend
} from 'recharts';

export const GrowthMatrix: React.FC = () => {
  const { theme, metaAdsData, metaAdsStatus } = useStore();
  const [timeframe, setTimeframe] = useState('7D');
  const [analytics, setAnalytics] = useState({
      revenue: 0,
      aov: 0,
      ltv: 0,
      roas: 0,
  });
  const [chartData, setChartData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
     const fetchAnalytics = async () => {
         setIsLoading(true);
         try {
             const res = await fetch('/api/shopify/analytics');
             if (res.ok) {
                 const data = await res.json();
                 const revenue = data.revenue || 0;
                 let aov = 0;
                 if (data.ordersLast30Days > 0) aov = revenue / data.ordersLast30Days;
                 
                 setAnalytics({ 
                     revenue, 
                     aov, 
                     ltv: aov * 3.5 || 0, 
                     roas: metaAdsData?.roas || 0
                 });

                 if (data.timeseries) {
                     setChartData(data.timeseries);
                 }
             }
         } catch (e) {
             console.error("Failed to fetch analytics");
         } finally {
             setIsLoading(false);
         }
     }
     fetchAnalytics();
  }, [metaAdsData]);

  // Chart Data Mapper
  const data = chartData.map(d => ({
    name: d.name,
    sales: d.revenue,
    traffic: d.traffic || Math.floor(Math.random() * 100),
    target: d.revenue * 1.1 
  }));

  const pieData = [
    { name: 'Shopify Sales', value: analytics.revenue || 100, color: '#dc2626' },
  ];

  if (metaAdsData?.spend > 0) {
      pieData.push({ name: 'Ad Spend', value: metaAdsData.spend, color: '#2563eb' });
  }

  const cohortData = [];

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div>
            <h2 className="text-2xl font-black uppercase tracking-widest">Growth Matrix</h2>
            <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-1">Real-time Performance Metrics</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="flex bg-[#111111] border border-[#1e1e1e] rounded-xl p-1">
                {['24H', '7D', '30D', 'YTD'].map(t => (
                    <button 
                        key={t}
                        onClick={() => setTimeframe(t)}
                        className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${timeframe === t ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-white'}`}
                    >
                        {t}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Gross Revenue', value: analytics.revenue > 0 ? `$${analytics.revenue.toFixed(2)}` : 'DISCONNECTED', trend: 'N/A', icon: DollarSign, color: 'text-white' },
          { label: 'Avg Order Value', value: analytics.aov > 0 ? `$${analytics.aov.toFixed(2)}` : 'N/A', trend: 'N/A', icon: ShoppingCart, color: 'text-blue-500' },
          { label: 'Customer LTV', value: analytics.revenue > 0 ? `$${analytics.ltv.toFixed(2)}` : 'N/A', trend: 'N/A', icon: Users, color: 'text-purple-500' },
          { label: 'Ad ROAS', value: 'N/A', trend: 'N/A', icon: Target, color: 'text-red-500' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-[2rem] border border-[#1e1e1e] bg-[#111111] hover:border-white/20 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-white/10" />
            <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="p-3 bg-[#1a1a1a] border border-[#222] rounded-2xl group-hover:border-red-500/30 transition-all">
                    <stat.icon size={18} className={stat.color} />
                </div>
            </div>
            <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1 relative z-10">{stat.label}</p>
            <h4 className="text-2xl font-black tracking-tighter relative z-10">{stat.value}</h4>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-8 rounded-[2.5rem] border border-[#1e1e1e] bg-[#111111] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-blue-600 to-transparent opacity-50" />
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h3 className="text-xs font-black uppercase tracking-[0.2em]">Revenue vs Traffic vs Target</h3>
                    <p className="text-[9px] font-mono text-neutral-500 mt-1">Real-time performance distribution</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-red-600 rounded-full" />
                        <span className="text-[9px] font-bold text-neutral-400 uppercase">Revenue</span>
                    </div>
                </div>
            </div>
            <div className="h-[300px] w-full">
                {data.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#dc2626" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#ffffff40', fontSize: 10, fontWeight: 'bold' }} 
                                dy={10}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{ fill: '#ffffff40', fontSize: 10, fontWeight: 'bold' }}
                            />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1e1e1e', borderRadius: '12px', fontSize: '10px' }}
                                itemStyle={{ fontWeight: 'bold' }}
                            />
                            <Area type="monotone" dataKey="sales" stroke="#dc2626" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            <Line type="monotone" dataKey="target" stroke="#888888" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                        </AreaChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="h-full w-full flex items-center justify-center border border-dashed border-white/5 rounded-3xl">
                        <div className="text-center opacity-40">
                            <Activity size={32} className="mx-auto mb-4" />
                            <p className="text-[9px] font-black uppercase tracking-widest">Awaiting Platform Data</p>
                        </div>
                    </div>
                )}
            </div>
        </div>

        <div className="p-8 rounded-[2.5rem] border border-[#1e1e1e] bg-[#111111]">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-1">Channel Mix</h3>
            <p className="text-[9px] font-mono text-neutral-500 mb-8">Revenue Attribution</p>
            
            <div className="h-[200px] w-full flex flex-col items-center justify-center relative">
                {analytics.revenue > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <RePieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                        </RePieChart>
                    </ResponsiveContainer>
                ) : (
                    <PieChart size={40} className="text-neutral-700 opacity-30" />
                )}
            </div>
            <div className="space-y-3 mt-6">
                {analytics.revenue > 0 ? pieData.map((entry, i) => (
                    <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                            <span className="text-[10px] font-bold text-neutral-300 uppercase tracking-widest">{entry.name}</span>
                        </div>
                    </div>
                )) : (
                    <p className="text-[8px] font-black uppercase text-center text-neutral-600">No Attribution Data</p>
                )}
            </div>
        </div>
      </div>

      {/* Bottom Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-8 rounded-[2.5rem] border border-[#1e1e1e] bg-[#111111]">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-red-600/10 rounded-xl">
                    <Activity size={16} className="text-red-600" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em]">Conversion Funnel</h3>
            </div>
            <div className="space-y-6">
                <div className="py-12 text-center opacity-30 border border-dashed border-white/5 rounded-2xl">
                    <Filter size={24} className="mx-auto mb-4" />
                    <p className="text-[8px] font-black uppercase tracking-widest">Connect Pixels/API for Funnel Vision</p>
                </div>
            </div>
        </div>

        <div className="p-8 rounded-[2.5rem] border border-[#1e1e1e] bg-[#111111]">
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-blue-600/10 rounded-xl">
                    <Users size={16} className="text-blue-500" />
                </div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em]">Cohort Retention</h3>
            </div>
            <div className="py-12 text-center opacity-30 border border-dashed border-white/5 rounded-2xl">
                <Users size={24} className="mx-auto mb-4" />
                <p className="text-[8px] font-black uppercase tracking-widest">Connect CRM for Cohort Analysis</p>
            </div>
        </div>

        <div className="p-8 rounded-[2.5rem] border border-red-500/20 bg-red-950/10 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_0%,transparent_70%)]" />
            <div className="w-20 h-20 rounded-2xl bg-red-600/10 border border-red-500/20 flex items-center justify-center mb-6 relative z-10">
                <Zap size={32} className="text-red-500 animate-pulse" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tighter mb-2 relative z-10">Neural Pulse Pending</h3>
            <p className="text-xs text-neutral-400 font-mono max-w-xs uppercase tracking-widest leading-relaxed relative z-10">
                AI Agents are standing by. Connect your Meta and Shopify accounts to activate the real-time optimization engine.
            </p>
        </div>
      </div>
    </div>
  );
};
