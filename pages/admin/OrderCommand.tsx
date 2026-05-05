import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { Truck, Search, Filter, Download, MessageSquare, X, ChevronRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const OrderCommand: React.FC = () => {
    const { orders } = useStore();
    const [isLoading, setIsLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
    const [filterPlatform, setFilterPlatform] = useState('ALL');
    const [filterStatus, setFilterStatus] = useState('ALL');

    const mappedOrders = orders.map((o: any) => ({
        ...o,
        platform: o.platform || 'SHOPIFY',
        value: o.total || 0,
        currency: 'USD'
    }));

    const filteredOrders = mappedOrders.filter(order => {
        if (filterPlatform !== 'ALL' && (order.platform || '').toUpperCase() !== filterPlatform) return false;
        if (filterStatus !== 'ALL' && (order.status || '').toUpperCase() !== filterStatus) return false;
        return true;
    });

    const getStatusColor = (status: string) => {
        switch ((status || '').toUpperCase()) {
            case 'DELIVERED': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'PROCESSING': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'SHIPPED': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
            case 'CANCELLED': return 'text-red-500 bg-red-500/10 border-red-500/20';
            default: return 'text-neutral-400 bg-neutral-500/10 border-neutral-500/20';
        }
    };

    const getPlatformColor = (platform: string) => {
        switch ((platform || '').toUpperCase()) {
            case 'SHOPIFY': return 'text-green-500';
            case 'TRENDYOL': return 'text-orange-500';
            case 'TIKTOK': return 'text-red-500';
            default: return 'text-white';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <Truck size={24} className="text-red-600" />
                    <h2 className="text-xl font-black uppercase tracking-widest">Logistics Command</h2>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                        <Download size={14} /> Export CSV
                    </button>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <select 
                    value={filterPlatform} 
                    onChange={(e) => setFilterPlatform(e.target.value)}
                    className="bg-[#111111] border border-[#1e1e1e] rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                >
                    <option value="ALL">All Platforms</option>
                    <option value="SHOPIFY">Shopify</option>
                    <option value="TRENDYOL">Trendyol</option>
                    <option value="TIKTOK">TikTok</option>
                </select>
                <select 
                    value={filterStatus} 
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-[#111111] border border-[#1e1e1e] rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                >
                    <option value="ALL">All Status</option>
                    <option value="PENDING">Pending</option>
                    <option value="PROCESSING">Processing</option>
                    <option value="SHIPPED">Shipped</option>
                    <option value="DELIVERED">Delivered</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
                <div className="flex-1 relative">
                    <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                    <input 
                        type="text" 
                        placeholder="SEARCH ORDERS..." 
                        className="w-full bg-[#111111] border border-[#1e1e1e] rounded-xl pl-10 pr-4 py-3 text-[10px] font-bold uppercase tracking-widest text-white outline-none focus:border-red-500/50"
                    />
                </div>
            </div>

            <div className="bg-[#111111] border border-[#1e1e1e] rounded-[2rem] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-[#1e1e1e] bg-white/5">
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Order ID</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Platform</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Customer</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Value</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Status</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500">Date</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-neutral-500 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading && (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center">
                                        <Loader2 size={32} className="opacity-20 mx-auto mb-4 animate-spin" />
                                        <p className="text-sm font-black uppercase tracking-widest text-neutral-500 mb-2">Fetching Orders</p>
                                    </td>
                                </tr>
                            )}
                            {!isLoading && filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="p-12 text-center">
                                        <Truck size={32} className="opacity-20 mx-auto mb-4" />
                                        <p className="text-sm font-black uppercase tracking-widest text-neutral-500 mb-2">No Orders Found</p>
                                        <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest">Connect Shopify or other platforms to view logistics data.</p>
                                    </td>
                                </tr>
                            )}
                            {filteredOrders.map((order) => (
                                <tr 
                                    key={order.id} 
                                    onClick={() => setSelectedOrder(order)}
                                    className="border-b border-[#1e1e1e] hover:bg-white/5 transition-colors cursor-pointer group"
                                >
                                    <td className="p-6 text-xs font-mono">{order.orderNumber}</td>
                                    <td className={`p-6 text-[10px] font-black uppercase tracking-widest ${getPlatformColor(order.platform)}`}>{order.platform}</td>
                                    <td className="p-6 text-xs font-bold">{order.customerName}</td>
                                    <td className="p-6 text-xs font-mono">${order.total.toFixed(2)}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-6 text-[10px] font-mono text-neutral-400">{order.date}</td>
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

            {/* Order Detail Drawer */}
            <AnimatePresence>
                {selectedOrder && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                            onClick={() => setSelectedOrder(null)}
                        />
                        <motion.div 
                            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#111111] border-l border-[#1e1e1e] z-[101] flex flex-col shadow-2xl"
                        >
                            <div className="p-6 border-b border-[#1e1e1e] flex justify-between items-center bg-white/5">
                                <h3 className="text-lg font-black uppercase tracking-widest">Order {selectedOrder.orderNumber}</h3>
                                <button onClick={() => setSelectedOrder(null)} className="p-2 bg-white/5 hover:bg-red-600 rounded-full transition-all">
                                    <X size={16} />
                                </button>
                            </div>
                            
                            <div className="flex-1 overflow-y-auto p-6 space-y-8 no-scrollbar">
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-4">Customer Details</h4>
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e] space-y-3">
                                        <div className="flex justify-between">
                                            <span className="text-[10px] font-mono text-neutral-500">Name</span>
                                            <span className="text-xs font-bold">{selectedOrder.customerName}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[10px] font-mono text-neutral-500">Email</span>
                                            <span className="text-xs font-mono">{selectedOrder.customerEmail}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-[10px] font-mono text-neutral-500">Destination</span>
                                            <span className="text-xs font-mono">{selectedOrder.shippingAddress}</span>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-4">Order Items</h4>
                                    <div className="space-y-3">
                                        {selectedOrder.items.map((item: any, i: number) => (
                                            <div key={i} className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e] flex justify-between items-center">
                                                <div>
                                                    <p className="text-xs font-bold">{item.name}</p>
                                                    {item.variant && <p className="text-[10px] font-mono text-neutral-500 mt-1">Variant: {item.variant}</p>}
                                                </div>
                                                <span className="text-xs font-mono bg-white/10 px-2 py-1 rounded-md">x{item.quantity}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-4">Fulfillment Status</h4>
                                    <div className="p-4 rounded-2xl bg-[#0a0a0a] border border-[#1e1e1e] flex justify-between items-center">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusColor(selectedOrder.status)}`}>
                                            {selectedOrder.status}
                                        </span>
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${getPlatformColor(selectedOrder.platform)}`}>
                                            {selectedOrder.platform}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 border-t border-[#1e1e1e] bg-[#0a0a0a]">
                                <a 
                                    href={`https://wa.me/1234567890?text=Hello ${selectedOrder.customerName}, regarding your order ${selectedOrder.orderNumber}...`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full py-4 bg-green-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-700 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(22,163,74,0.3)]"
                                >
                                    <MessageSquare size={16} /> Send WhatsApp Message
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};
