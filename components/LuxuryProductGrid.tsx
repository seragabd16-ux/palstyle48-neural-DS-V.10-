
import React, { useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { ProductCard } from './ProductCard';
import { Shield, Zap, Truck, ArrowLeft, ArrowRight, Layers } from 'lucide-react';
import { Product } from '../types';

interface ProductRowProps {
  title: string;
  products: Product[];
  direction?: 'left' | 'right';
}

const ProductRow: React.FC<ProductRowProps> = ({ title, products }) => {
  const { theme } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (offset: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  if (products.length === 0) return null;

  return (
    <div className="mb-20">
      <div className="px-6 max-w-[1800px] mx-auto flex items-end justify-between mb-8">
        <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
          {title} <span className="text-brand-red text-lg align-top ml-1 font-mono">({products.length})</span>
        </h3>
        <div className="flex gap-4">
          <button onClick={() => scroll(-400)} className={`p-3 rounded-full border transition-all ${theme === 'dark' ? 'border-white/10 hover:bg-white hover:text-black' : 'border-black/10 hover:bg-black hover:text-white'}`}>
            <ArrowLeft size={16} />
          </button>
          <button onClick={() => scroll(400)} className={`p-3 rounded-full border transition-all ${theme === 'dark' ? 'border-white/10 hover:bg-white hover:text-black' : 'border-black/10 hover:bg-black hover:text-white'}`}>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-6 max-w-[1800px] mx-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-12"
      >
        {products.map((product, index) => (
          <div key={product.id} className="min-w-[280px] md:min-w-[25%] snap-start">
            <ProductCard product={product} index={index} />
          </div>
        ))}
        {/* End Spacer */}
        <div className="min-w-[50px] md:min-w-[100px]" />
      </div>
    </div>
  );
};

export const LuxuryProductGrid: React.FC = () => {
  const { products } = useStore();

  // Optimized Logic: Filter products into strategic lines using useMemo for performance
  const { row1, row2, row3 } = useMemo(() => {
      const winter = products.filter(p => p.category?.includes('Winter') || p.category?.includes('Hoodie') || p.category?.includes('Jacket'));
      const active = products.filter(p => p.category?.includes('Sport') || p.category?.includes('Summer') || p.category?.includes('Active'));
      const heritage = products.filter(p => p.category?.includes('Kufiya') || p.category?.includes('Accessories') || p.category?.includes('Handmade'));

      return {
          row1: winter,
          row2: active,
          row3: heritage
      };
  }, [products]);

  return (
    <div className="py-12">
      {/* HUD Header */}
      <div className="px-6 max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-white/5 pb-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
             <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-xs">Live Archive</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none">
            Selected <br/> <span className="text-neutral-700">Artifacts</span>
          </h2>
        </div>
        
        <div className="flex gap-12 text-neutral-500 font-mono text-[10px] uppercase tracking-widest hidden lg:flex">
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2"><Truck size={12}/> Global Delivery</span>
            <span className="text-white">Active</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2"><Shield size={12}/> Security Protocol</span>
            <span className="text-white">Encrypted</span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="flex items-center gap-2"><Layers size={12}/> Stock Level</span>
            <span className="text-white">{products.length} Units</span>
          </div>
        </div>
      </div>

      {/* The 3 Lines (Carousels) */}
      <ProductRow title="Heavy Armor (Winter)" products={row1} />
      <ProductRow title="Active & Essentials" products={row2} />
      <ProductRow title="Heritage & Gear" products={row3} />
    </div>
  );
};
