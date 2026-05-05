import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Users, Search, Download, Upload, MessageSquare, X, ChevronRight, Activity, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CRMSystem: React.FC = () => {
    const { customers } = useStore();
    const [isLoading, setIsLoading] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState<any | null>(null);
    const [filterSegment, setFilterSegment] = useState('ALL');
    const [filterSource, setFilterSource] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');

    const mappedCustomers = customers.map((c: any) => ({
        ...c,
        sourcePlatform: 'SHOPIFY',
        status: (c.ordersCount || 0) > 5 ? 'VIP' : ((c.ordersCount || 0) >= 1 ? 'REGULAR' : 'LEAD'),
        lastOrderDate: 'N/A'
    }));

    const filteredCustomers = mappedCustomers.filter(customer => {
        if (filterSegment !== 'ALL' && (customer.status || '').toUpperCase() !== filterSegment) return false;
        if (filterSource !== 'ALL' && (customer.sourcePlatform || '').toUpperCase() !== filterSource) return false;
        if (searchQuery && !(customer.name || '').toLowerCase().includes(searchQuery.toLowerCase()) && !(customer.email || '').toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
    });

    const getSegmentColor = (segment: string) => {
        switch ((segment || '').toUpperCase()) {
            case 'VIP': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'REGULAR': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            case 'AT-RISK': return 'text-red-500 bg-red-500/10 border-red-500/20';
            case 'LEAD': return 'text-neutral-400 bg-neutral-500/10 border-neutral-500/20';
            default: return 'text-white bg-white/10 border-white/20';
        }
    };

    const getSourceColor = (source: string) => {
        switch ((source || '').toUpperCase()) {
            case 'SHOPIFY': return 'text-green-500';
            case 'TRENDYOL': return 'text-orange-500';
            case 'TIKTOK': return 'text-red-500';
            case 'META LEAD': return 'text-blue-600';
            case 'WHATSAPP': return 'text-green-400';
            default: return 'text-neutral-400';
        }
    };

    const stats = {
        total: mappedCustomers.length,
        vip: mappedCustomers.filter(c => (c.status || '').toUpperCase() === 'VIP').length,
        atRisk: mappedCustomers.filter(c => (c.status || '').toUpperCase() === 'AT-RISK').length,
        leads: mappedCustomers.filter(c => (c.status || '').toUpperCase() === 'LEAD').length,
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <Users size={24} className="text-red-600" />
                    <h2 className="text-xl font-black uppercase tracking-widest">Operatives CRM</h2>
                </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-6 rounded-[2rem] bg-[#111111] border border-[#1e1e1e] flex flex-col justify-center items-center text-center hover:border-white/20 transition-all">
                    <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-2">Total Operatives</p>
                    <h3 className="text-3xl font-black">{stats.total}</h3>
                </div>
                <div className="p-6 rounded-[2rem] bg-[#111111] border border-yellow-500/20 flex flex-col justify-center items-center text-center hover:border-yellow-500/40 transition-all">
                    <p className="text-[9px] font-black uppercase tracking-widest text-yellow-500 mb-2">VIP</p>
                    <h3 className="text-3xl font-black text-yellow-500">{stats.vip}</h3>
                </div>
                <div className="p-6 rounded-[2rem] bg-[#111111] border border-red-500/20 flex flex-col justify-center items-center text-center hover:border-red-500/40 transition-all">
                    <p className="text-[9px] font-black uppercase tracking-widest text-red-500 mb-2">At-Risk</p>
                    <h3 className="text-3xl font-black text-red-500">{stats.atRisk}</h3>
                </div>
                <div className="p-6 rounded-[2rem] bg-[#111111] border border-neutral-500/20 flex flex-col justify-center items-center text-center hover:border-neutral-500/40 transition-all">
                    <p className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-2">New Leads</p>
                    <h3 className="text-3xl font-black text-neutral-400">{stats.leads}</h3>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <select 
                    value={filterSegment} 
                    onChange={(e) => setFilterSegment(e.target.value)}
                    className="bg-[#111111] border border-[#1e1e1e] rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                >
                    <option value="ALL">All Segments</option>
                    <option value="VIP">VIP</option>
                    <option value="REGULAR">Regular</option>
                    <option value="AT-RISK">At-Risk</option>
                    <option value="LEAD">Lead</option>
                </select>
                <select 
                    value={filterSource} 
                    onChange={(e) => setFilterSource(e.target.value)}
                    className="bg-[#111111] border border-[#1e1e1e] rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                >
                    <option value="ALL">All Sources</option>
                    <option value="SHOPIFY">Shopify</option>
                    <option value="TRENDYOL">Trendyol</option>
                    <option value="TIKTOK">TikTok</option>
                    <option value="META LEAD">Meta Lead</option>
                    <option value="WHATSAPP">WhatsApp</option>
                    <option value="MANUAL">Manual</option>
                </select>
                <div className="flex-1 relative">
                    <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input 
                        type="text" 
                        placeholder="SEARCH BY NAME OR EMAIL..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#111111] border border-[#1e1e1e] rounded-xl pl-10 pr-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-[#111111] border border-[#1e1e1e] rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#1e1e1e] bg-white/5">
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Operative</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Source</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Segment</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Total Spent</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Orders</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Last Active</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center">
                                        <Loader2 size={32} className="opacity-20 mx-auto mb-4 animate-spin" />
                                        <p className="text-sm font-black uppercase tracking-widest text-neutral-500 mb-2">Fetching Operatives</p>
                                    </td>
                                </tr>
                            )}
                            {!isLoading && filteredCustomers.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center">
                                        <Users size={32} className="opacity-20 mx-auto mb-4" />
                                        <p className="text-sm font-black uppercase tracking-widest text-neutral-500 mb-2">No Customers Found</p>
                                        <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">Connect Shopify to load operatives data.</p>
                                    </td>
                                </tr>
                            )}
                            {filteredCustomers.map((customer) => (
                                <tr 
                                    key={customer.id} 
                                    onClick={() => setSelectedCustomer(customer)}
                                    className="border-b border-[#1e1e1e] hover:bg-white/5 transition-colors cursor-pointer group"
                                >
                                    <td className="p-6">
                                        <p className="text-xs font-bold">{customer.name}</p>
                                        <p className="text-[10px] font-mono text-neutral-500">{customer.email}</p>
                                    </td>
                                    <td className={`p-6 text-[10px] font-black uppercase tracking-widest ${getSourceColor(customer.sourcePlatform)}`}>{customer.sourcePlatform}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getSegmentColor(customer.status)}`}>
                                            {customer.status}
                                        </span>
                                    </td>
                                    <td className="p-6 text-xs font-mono">${customer.totalSpent.toFixed(2)}</td>
                                    <td className="p-6 text-xs font-mono">{customer.orderCount}</td>
                                    <td className="p-6 text-[10px] font-mono text-neutral-400">{customer.lastOrderDate}</td>
                                    <td className="p-6 text-right">
                                        <button className="p-2 rounded-xl bg-white/5 text-neutral-400 group-hover:text-white group-hover:bg-red-600 transition-all">
                                            <ChevronRight size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex gap-4 justify-end mt-6">
                <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <Upload size={14} /> Import CSV
                </button>
                <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                    <Download size={14} /> Export CSV
                </button>
            </div>

            {/* Profile Drawer */}
            <AnimatePresence>
                {selectedCustomer && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                            onClick={() => setSelectedCustomer(null)}
                        />
                        <motion.div 
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#111111] border-l border-[#1e1e1e] z-[101] flex flex-col shadow-2xl"
                        >
                            <div className="p-6 border-b border-[#1e1e1e] flex justify-between items-center bg-white/5">
                                <h3 className="text-lg font-black uppercase tracking-widest">Operative Profile</h3>
                                <button onClick={() => setSelectedCustomer(null)} className="p-2 bg-white/5 hover:bg-red-600 rounded-full transition-all">
                                    <X size={16} />
                                </button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 text-2xl font-black">
                                        {selectedCustomer.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold">{selectedCustomer.name}</h2>
                                        <p className="text-[10px] font-mono text-neutral-500">{selectedCustomer.email}</p>
                                        <p className="text-[10px] font-mono text-neutral-500 mt-1">+1 (555) 019-8273</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-1">Segment</p>
                                        <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest border ${getSegmentColor(selectedCustomer.status)}`}>
                                            {selectedCustomer.status}
                                        </span>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-1">Source</p>
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${getSourceColor(selectedCustomer.sourcePlatform)}`}>
                                            {selectedCustomer.sourcePlatform}
                                        </span>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-1">LTV</p>
                                        <p className="text-sm font-mono">${selectedCustomer.totalSpent.toFixed(2)}</p>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-neutral-500 mb-1">Orders</p>
                                        <p className="text-sm font-mono">{selectedCustomer.orderCount}</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
                                        <Activity size={12} /> Timeline
                                    </h4>
                                    <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white/20 bg-[#111111] text-neutral-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                                <div className="w-1.5 h-1.5 bg-red-600 rounded-full" />
                                            </div>
                                            <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-red-500">Order Placed</span>
                                                    <span className="text-[8px] font-mono text-neutral-500">{selectedCustomer.lastOrderDate}</span>
                                                </div>
                                                <p className="text-[10px] text-neutral-400">Purchased 2 items via {selectedCustomer.sourcePlatform}</p>
                                            </div>
                                        </div>
                                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white/20 bg-[#111111] text-neutral-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                                <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full" />
                                            </div>
                                            <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e]">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Account Created</span>
                                                    <span className="text-[8px] font-mono text-neutral-500">2024-11-01</span>
                                                </div>
                                                <p className="text-[10px] text-neutral-400">Signed up via {selectedCustomer.sourcePlatform}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t border-[#1e1e1e] bg-[#0a0a0a]">
                                <a 
                                    href={`https://wa.me/15550198273?text=Hello ${selectedCustomer.name}, we have a special offer for you...`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-4 bg-green-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(22,163,74,0.3)]"
                                >
                                    <MessageSquare size={16} /> Send Campaign (WhatsApp)
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};
