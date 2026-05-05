
import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, AlertTriangle, CheckCircle, Edit2, Save, X, Search, Plus, Trash2, Tag, Layers, DollarSign, Package, Filter, ArrowUpDown } from 'lucide-react';
import { Product } from '../../types';

export const InventoryManager: React.FC = () => {
  const { products, updateProductStock, addProduct, deleteProduct, shopifyStatus, fetchShopifyData } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const handleSync = async () => {
      await fetchShopifyData();
  };

  const categories = ['ALL', ...Array.from(new Set(products.map(p => p.category.toUpperCase())))];

  // Rest of state...
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Winter Clothes',
    price: 0,
    stock: 0,
    image: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/76.png?v=1767779800', // Default placeholder
    description: ''
  });

  const handleStartEdit = (id: string, currentStock: number) => {
    setEditingId(id);
    setEditValue(currentStock);
  };

  const handleSave = (id: string) => {
    updateProductStock(id, editValue);
    setEditingId(null);
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    
    const product: Product = {
      id: `PLS-${Math.floor(Math.random() * 10000)}`,
      name: newProduct.name!,
      price: Number(newProduct.price),
      category: newProduct.category || 'Uncategorized',
      stock: Number(newProduct.stock) || 0,
      image: newProduct.image || 'https://via.placeholder.com/150',
      description: newProduct.description || 'New arrival from the archives.',
      details: ['New Arrival', 'Premium Quality'],
      colors: ['Black']
    };

    addProduct(product);
    setIsAddModalOpen(false);
    setNewProduct({ name: '', category: 'Winter Clothes', price: 0, stock: 0, description: '' });
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'ALL' || p.category.toUpperCase() === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 relative pb-20">
      
      {/* Header & Tools */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-widest">Inventory Control</h2>
          <div className="flex items-center gap-3 mt-1">
             <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
             <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">Live System // {products.length} Active SKUs</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <div className="relative group flex-1 md:flex-none">
               <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-hover:text-white transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search Archive..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full md:w-64 bg-[#111111] border border-[#1e1e1e] rounded-xl py-3 pl-10 pr-6 text-xs text-white placeholder:text-neutral-600 outline-none focus:border-red-600 transition-all shadow-lg"
               />
            </div>
            
            <button 
                onClick={handleSync}
                disabled={shopifyStatus === 'loading'}
                className="p-3 bg-[#111111] border border-[#1e1e1e] rounded-xl text-neutral-400 hover:text-white transition-all disabled:opacity-50"
                title="Sync with Shopify"
            >
                <ArrowUpDown size={16} className={shopifyStatus === 'loading' ? 'animate-spin' : ''} />
            </button>

            <button 
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl font-black text-[10px] tracking-widest uppercase hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]"
            >
                <Plus size={14} /> Add Asset
            </button>
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
              <button 
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                      filterCategory === cat 
                      ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.2)]' 
                      : 'bg-[#111111] border border-[#1e1e1e] text-neutral-500 hover:text-white'
                  }`}
              >
                  {cat}
              </button>
          ))}
      </div>

      {/* Main Grid Table */}
      <div className="bg-[#111111] border border-[#1e1e1e] rounded-[2rem] overflow-hidden shadow-2xl relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-transparent to-transparent opacity-50" />
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1e1e1e] bg-[#0a0a0a]">
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest pl-8">Asset Profile</th>
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest">Category</th>
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest text-right">Value</th>
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest text-center">Status</th>
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest text-right">Stock</th>
                <th className="p-6 text-[9px] font-black text-neutral-500 uppercase tracking-widest text-right pr-8">Protocol</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
              {filteredProducts.map((p) => (
                <motion.tr 
                    key={p.id} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="border-b border-[#1e1e1e] hover:bg-white/5 transition-colors group"
                >
                  <td className="p-6 pl-8">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#1e1e1e] bg-[#0a0a0a] shrink-0">
                            <img src={p.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        </div>
                        <div>
                            <div className="text-xs font-bold text-white uppercase tracking-wide group-hover:text-red-500 transition-colors">{p.name}</div>
                            <div className="text-[9px] text-neutral-500 font-mono mt-1">ID: {p.id}</div>
                        </div>
                    </div>
                  </td>
                  <td className="p-6">
                     <span className="px-3 py-1.5 bg-[#0a0a0a] rounded-lg text-[9px] font-bold text-neutral-400 uppercase tracking-wider border border-[#1e1e1e]">
                        {p.category}
                     </span>
                  </td>
                  <td className="p-6 text-[11px] text-white font-mono text-right font-bold">${p.price.toFixed(2)}</td>
                  <td className="p-6 text-center">
                    {p.stock < 10 ? (
                        <div className="inline-flex items-center justify-center gap-2 text-red-500 bg-red-500/10 px-3 py-1.5 rounded-lg border border-red-500/20">
                            <AlertTriangle size={12} className="animate-pulse" /> 
                            <span className="text-[9px] font-black uppercase tracking-widest">Critical</span>
                        </div>
                    ) : (
                        <div className="inline-flex items-center justify-center gap-2 text-green-500 bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20">
                            <CheckCircle size={12} /> 
                            <span className="text-[9px] font-black uppercase tracking-widest">Stable</span>
                        </div>
                    )}
                  </td>
                  <td className="p-6 text-right">
                    {editingId === p.id ? (
                        <input 
                          autoFocus
                          type="number" 
                          value={editValue} 
                          onChange={(e) => setEditValue(parseInt(e.target.value))}
                          className="w-20 bg-[#0a0a0a] border border-red-600 text-white text-right px-3 py-2 rounded-lg text-xs font-mono outline-none shadow-[0_0_15px_rgba(220,38,38,0.2)]"
                        />
                    ) : (
                        <span className={`text-xs font-mono font-bold ${p.stock < 10 ? 'text-red-500' : 'text-neutral-300'}`}>{p.stock}</span>
                    )}
                  </td>
                  <td className="p-6 pr-8 text-right">
                     {editingId === p.id ? (
                        <div className="flex items-center justify-end gap-2">
                           <button onClick={() => handleSave(p.id)} className="p-2 bg-green-600/20 text-green-500 border border-green-500/30 rounded-lg hover:bg-green-600/30 transition-all"><Save size={14} /></button>
                           <button onClick={() => setEditingId(null)} className="p-2 bg-neutral-800 text-neutral-400 border border-neutral-700 rounded-lg hover:text-white transition-all"><X size={14} /></button>
                        </div>
                     ) : (
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => handleStartEdit(p.id, p.stock)} className="p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-lg transition-all" title="Edit Stock">
                                <Edit2 size={14} />
                            </button>
                            <button onClick={() => deleteProduct(p.id)} className="p-2 text-neutral-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all" title="Delete Asset">
                                <Trash2 size={14} />
                            </button>
                        </div>
                     )}
                  </td>
                </motion.tr>
              ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
              <div className="p-12 text-center text-neutral-500 font-mono text-xs uppercase tracking-widest">
                  No assets found matching criteria.
              </div>
          )}
        </div>
      </div>

      {/* ADD PRODUCT MODAL */}
      <AnimatePresence>
        {isAddModalOpen && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setIsAddModalOpen(false)}
                    className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }} 
                    animate={{ scale: 1, opacity: 1, y: 0 }} 
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="bg-[#111111] border border-[#1e1e1e] rounded-[3rem] p-8 w-full max-w-2xl relative z-10 shadow-2xl"
                >
                    <div className="flex justify-between items-start mb-8 border-b border-[#1e1e1e] pb-6">
                        <div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Initialize New Asset</h3>
                            <p className="text-neutral-500 text-[10px] font-mono uppercase tracking-widest mt-1">Enter Artifact Details for Archival</p>
                        </div>
                        <button onClick={() => setIsAddModalOpen(false)} className="p-2 bg-white/5 hover:bg-red-600 rounded-full text-white transition-all"><X size={20} /></button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[9px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-2"><Tag size={12}/> Name</label>
                                <input 
                                    type="text" 
                                    value={newProduct.name}
                                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                                    className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl p-4 text-xs text-white placeholder:text-neutral-700 outline-none focus:border-red-600 transition-all"
                                    placeholder="ASSET NAME"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-2"><Layers size={12}/> Category</label>
                                <select 
                                    value={newProduct.category}
                                    onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                                    className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl p-4 text-xs text-white outline-none focus:border-red-600 transition-all appearance-none"
                                >
                                    <option value="Winter Clothes">Winter Clothes</option>
                                    <option value="Summer Clothes">Summer Clothes</option>
                                    <option value="Sport Clothes">Sport Clothes</option>
                                    <option value="Kufiya">Kufiya</option>
                                    <option value="Accessories">Accessories</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-5">
                            <div className="space-y-2">
                                <label className="text-[9px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-2"><DollarSign size={12}/> Price</label>
                                <input 
                                    type="number" 
                                    value={newProduct.price}
                                    onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                                    className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl p-4 text-xs text-white placeholder:text-neutral-700 outline-none focus:border-red-600 transition-all"
                                    placeholder="0.00"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] font-black uppercase tracking-widest text-neutral-500 flex items-center gap-2"><Package size={12}/> Stock</label>
                                <input 
                                    type="number" 
                                    value={newProduct.stock}
                                    onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                                    className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl p-4 text-xs text-white placeholder:text-neutral-700 outline-none focus:border-red-600 transition-all"
                                    placeholder="0"
                                />
                            </div>
                        </div>
                        <div className="col-span-1 md:col-span-2 space-y-2">
                             <label className="text-[9px] font-black uppercase tracking-widest text-neutral-500">Manifesto (Description)</label>
                             <textarea 
                                rows={3}
                                value={newProduct.description}
                                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                                className="w-full bg-[#0a0a0a] border border-[#1e1e1e] rounded-xl p-4 text-xs text-white placeholder:text-neutral-700 outline-none focus:border-red-600 transition-all resize-none"
                                placeholder="Describe the artifact..."
                             />
                        </div>
                    </div>

                    <button 
                        onClick={handleAddProduct}
                        className="w-full py-4 bg-red-600 text-white font-black uppercase tracking-[0.2em] rounded-xl hover:bg-red-700 transition-all text-[10px] flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                    >
                        <Save size={16} /> Confirm Archival
                    </button>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </div>
  );
};
