
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { motion } from 'framer-motion';
import { Activity, Grid, List, Filter } from 'lucide-react';

interface CategoryPageProps {
  forcedCategory?: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ forcedCategory }) => {
  const { category } = useParams<{ category: string }>();
  const { products, theme } = useStore();
  const targetCategory = forcedCategory || category || 'Collection';
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter Logic
  let displayProducts = targetCategory === 'Collection'
      ? products // Show ALL products if Collection
      : products.filter(p => p.category?.toLowerCase() === targetCategory.toLowerCase());

  // Sorting Logic
  if (sortBy === 'price-asc') displayProducts = [...displayProducts].sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') displayProducts = [...displayProducts].sort((a, b) => b.price - a.price);

  const MotionDiv = motion.div as any;

  return (
    <div className={`min-h-screen pt-24 transition-colors duration-500 ${theme === 'dark' ? 'bg-core-bg text-white' : 'bg-core-bg text-black'}`}>
      
      {/* 1. CINEMATIC HEADER */}
      <div className="relative w-full px-6 md:px-12 pb-12 overflow-hidden border-b border-white/5">
        <div className="max-w-[1800px] mx-auto pt-12 md:pt-24 relative z-10">
            <MotionDiv 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                    <span className="text-red-600 font-mono text-xs tracking-[0.4em] uppercase">Secure Archive // {displayProducts.length} Units</span>
                </div>
                
                <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-8 mix-blend-difference">
                    {targetCategory === 'Collection' ? 'Full Archive' : targetCategory}
                </h1>

                <p className="max-w-xl text-neutral-500 font-light text-sm md:text-base leading-relaxed">
                    Artifacts retrieved from the Palstyle48 secure database. 
                    Each piece represents a fragment of resistance, engineered for the modern vanguard.
                </p>
            </MotionDiv>
        </div>

        {/* Background Ambient Text */}
        <div className="absolute -top-10 -right-20 opacity-[0.03] pointer-events-none select-none overflow-hidden">
            <h1 className="text-[15vw] font-black leading-none uppercase whitespace-nowrap">{targetCategory}</h1>
        </div>
      </div>

      {/* 2. CONTROL BAR */}
      <div className={`sticky top-20 z-40 backdrop-blur-xl border-b transition-colors ${theme === 'dark' ? 'bg-black/80 border-white/10' : 'bg-white/80 border-black/5'}`}>
        <div className="max-w-[1800px] mx-auto px-6 h-16 flex items-center justify-between">
            
            {/* Left: Filter Trigger (Mock) */}
            <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-red-600 transition-colors">
                <Filter size={14} />
                <span>Filter</span>
            </button>

            {/* Right: Sort & View */}
            <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-3">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500">Sort:</span>
                    <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-transparent text-[10px] font-bold uppercase outline-none cursor-pointer hover:text-red-600 transition-colors"
                    >
                        <option value="default">Relevance</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                    </select>
                </div>

                <div className="h-4 w-[1px] bg-neutral-800" />

                <div className="flex gap-2">
                    <button onClick={() => setViewMode('grid')} className={`p-2 rounded ${viewMode === 'grid' ? 'text-white bg-neutral-800' : 'text-neutral-500 hover:text-white'}`}>
                        <Grid size={14} />
                    </button>
                    <button onClick={() => setViewMode('list')} className={`p-2 rounded ${viewMode === 'list' ? 'text-white bg-neutral-800' : 'text-neutral-500 hover:text-white'}`}>
                        <List size={14} />
                    </button>
                </div>
            </div>
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <div className="max-w-[1800px] mx-auto px-6 py-12">
        <MotionDiv 
            initial="hidden"
            animate="visible"
            variants={{
                hidden: { opacity: 0 },
                visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.05 }
                }
            }}
            className={`
                ${viewMode === 'grid' 
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12' 
                    : 'flex flex-col gap-4 max-w-4xl mx-auto'
                }
            `}
        >
            {displayProducts.map((product, i) => (
                viewMode === 'grid' ? (
                    <ProductCard key={product.id} product={product} index={i} />
                ) : (
                    // Simple List View Card
                    <motion.div 
                        key={product.id}
                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                        className="flex gap-6 p-4 border border-white/5 bg-neutral-900/20 rounded-2xl hover:border-red-600/30 transition-all group"
                    >
                        <div className="w-24 h-32 bg-neutral-900 rounded-lg overflow-hidden shrink-0">
                            <img 
                                src={product.image} 
                                loading="lazy" 
                                decoding="async"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" 
                            />
                        </div>
                        <div className="flex-1 py-2">
                            <h3 className="text-lg font-black uppercase text-white mb-1">{product.name}</h3>
                            <p className="text-xs text-neutral-500 font-mono mb-4">{product.category}</p>
                            <p className="text-sm font-bold text-white">${product.price}</p>
                        </div>
                        <div className="flex items-center px-6">
                           <button className="px-6 py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-600 hover:text-white transition-all">
                               View
                           </button>
                        </div>
                    </motion.div>
                )
            ))}
        </MotionDiv>
        
        {displayProducts.length === 0 && (
            <div className="h-96 flex flex-col items-center justify-center text-neutral-500">
                <Activity size={48} strokeWidth={1} className="mb-4 opacity-50" />
                <p className="text-xs uppercase tracking-[0.3em] font-black">Sector Empty</p>
                <div className="w-12 h-[1px] bg-red-600/50 mt-4"></div>
            </div>
        )}
      </div>
    </div>
  );
};
