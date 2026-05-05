
import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { PenTool, Shield, Sparkles } from 'lucide-react';

export const HandmadePage: React.FC = () => {
  const { products } = useStore();
  const handmadeProducts = products.filter(p => p.category === 'Handmade' || p.category === 'Kufiya');

  const MotionDiv = motion.div as any;

  return (
    <div className="min-h-screen bg-black text-white pt-32 pb-20">
      <header className="max-w-[1400px] mx-auto px-6 mb-24">
        <div className="flex items-center gap-3 mb-6">
           <PenTool size={16} className="text-red-600" />
           <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-neutral-500">The Artisan Archive</span>
        </div>
        <h1 className="text-6xl md:text-9xl font-light tracking-tighter uppercase leading-[0.8] mb-12">
          HANDMADE <br/> <span className="italic font-serif text-neutral-600">ARTIFACTS</span>
        </h1>
        <div className="max-w-2xl h-[1px] bg-gradient-to-r from-red-600/50 to-transparent" />
        <p className="mt-8 text-neutral-500 font-mono text-[11px] uppercase tracking-widest leading-relaxed max-w-xl">
           Every piece in this collection is a testament to survival. 
           Hand-woven in the heart of Gaza, using traditional methods passed 
           down through centuries of resistance.
        </p>
      </header>

      <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
         {handmadeProducts.map((product, i) => (
           <ProductCard key={product.id} product={product} index={i} />
         ))}
         
         {/* Artisanal Detail Card */}
         <MotionDiv 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="col-span-1 md:col-span-2 bg-neutral-900/30 border border-white/5 rounded-3xl p-12 flex flex-col justify-center items-center text-center space-y-8"
         >
            <Sparkles className="text-red-600" size={32} />
            <h3 className="text-3xl font-light uppercase tracking-tighter">The Touch of <span className="italic font-serif">Humanity</span></h3>
            <p className="text-neutral-500 text-sm max-w-md leading-relaxed">
              We don't use high-speed factory belts. We use hands that have 
              plowed the land and protected the future. This is the difference.
            </p>
            <div className="flex items-center gap-4 pt-6 text-[9px] font-mono text-neutral-600 uppercase tracking-widest">
               <span className="flex items-center gap-2"><Shield size={12}/> Authenticity Certified</span>
               <span className="w-1 h-1 bg-neutral-800 rounded-full" />
               <span>Limited Batches</span>
            </div>
         </MotionDiv>
      </div>
    </div>
  );
};
