import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { CinematicHero } from '../components/CinematicHero';
import { SocialStories } from '../components/SocialStories';
import { SectorGrid } from '../components/SectorGrid';
import { SpotlightCursor } from '../components/SpotlightCursor';
import { Marquee } from '../components/Marquee';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Crosshair, Play } from 'lucide-react';

export const Home: React.FC = () => {
  const { products } = useStore();
  
  // Parallax Logic
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const featuredProduct = products.find(p => p.category === 'Hoodies') || products[0];

  return (
    <div ref={containerRef} className="bg-black overflow-x-hidden selection:bg-red-600 selection:text-white cursor-none-override">
      <SpotlightCursor />
      
      {/* 1. HERO SECTION */}
      <CinematicHero />

      {/* 2. MANIFESTO & ORIGIN */}
      <section className="relative py-32 border-b border-white/5">
         <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
               <div className="flex items-center gap-4">
                  <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                  <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-xs">The Origin</span>
               </div>
               <h2 className="text-4xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                  Not Designed. <br/>
                  <span className="text-neutral-600">Engineered.</span>
               </h2>
               <p className="text-neutral-400 text-lg md:text-xl font-light leading-relaxed max-w-md">
                  We don't follow trends. We archive resistance. Every thread is a coordinate, every stitch a memory of the land. This is the uniform for the modern vanguard.
               </p>
               <Link to="/about" className="inline-flex items-center gap-2 text-white border-b border-white pb-1 hover:text-red-600 hover:border-red-600 transition-all uppercase tracking-widest text-xs font-bold">
                  Read The Protocol <ArrowUpRight size={14} />
               </Link>
            </div>
            
            <div className="relative h-[600px] w-full overflow-hidden rounded-sm group">
               <motion.div 
                 className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center grayscale brightness-75 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
               />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-500" />
               
               {/* Floating UI */}
               <div className="absolute bottom-8 left-8 border-l-2 border-white pl-4">
                  <span className="block text-[10px] uppercase tracking-widest text-white mb-1">Location</span>
                  <span className="block text-2xl font-black text-white uppercase tracking-tighter">Gaza Strip</span>
               </div>
               <div className="absolute top-8 right-8">
                  <Crosshair className="text-white opacity-50" />
               </div>
            </div>
         </div>
      </section>

      <Marquee text="DARK LUXURY • RESISTANCE WEAR • PALSTYLE48 •" direction="left" />

      {/* 3. THE ARTIFACT (Spotlight Product) */}
      <section className="py-32 relative bg-neutral-950 overflow-hidden">
         {/* Background Text */}
         <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none opacity-[0.03]">
            <h1 className="text-[30vw] font-black uppercase text-white leading-none">ICON</h1>
         </div>

         <div className="max-w-[1600px] mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
               
               {/* Product Image */}
               <div className="lg:col-span-7 relative group">
                  <div className="aspect-[4/5] bg-neutral-900 overflow-hidden relative">
                     <motion.img 
                        initial={{ scale: 1.2 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        src={featuredProduct?.image || "https://picsum.photos/seed/hoodie/800/800"} 
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                     
                     {/* Interactive Dots */}
                     <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute top-[30%] left-[40%] cursor-pointer group/dot"
                     >
                        <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                           <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        </div>
                        <div className="absolute left-6 top-0 bg-black/80 backdrop-blur border border-white/10 p-2 rounded w-32 opacity-0 group-hover/dot:opacity-100 transition-opacity pointer-events-none">
                           <p className="text-[8px] text-neutral-400 uppercase tracking-widest">Material</p>
                           <p className="text-[10px] text-white font-bold">Heavyweight Cotton</p>
                        </div>
                     </motion.div>
                  </div>
               </div>

               {/* Product Info */}
               <div className="lg:col-span-5 space-y-10">
                  <div>
                     <span className="text-red-600 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">The Artifact // 001</span>
                     <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter leading-none mb-6">
                        {featuredProduct?.name || "The Essential"}
                     </h2>
                     <p className="text-neutral-400 text-lg font-light leading-relaxed">
                        Precision engineered for the streets. Features our signature Kufiya geometry embedded in the fabric structure. Oversized fit. Unapologetic presence.
                     </p>
                  </div>

                  <div className="grid grid-cols-2 gap-8 border-y border-white/10 py-8">
                     <div>
                        <span className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Weight</span>
                        <span className="block text-xl font-bold text-white">450 GSM</span>
                     </div>
                     <div>
                        <span className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-1">Edition</span>
                        <span className="block text-xl font-bold text-white">Limited Run</span>
                     </div>
                  </div>

                  <Link to={`/product/${featuredProduct?.id || '1'}`} className="block w-full">
                     <button className="w-full bg-white text-black h-16 font-black uppercase tracking-[0.2em] hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 group">
                        <span>Acquire Asset</span>
                        <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                  </Link>
               </div>
            </div>
         </div>
      </section>

      <Marquee text="WORLDWIDE SHIPPING • FROM GAZA TO THE WORLD •" direction="right" className="border-t-0" />

      {/* 4. SECTOR GRID (Categories) */}
      <SectorGrid />

      {/* 5. LATEST DROPS GRID */}
      <section className="py-32 px-6 max-w-[1800px] mx-auto">
         <div className="flex justify-between items-end mb-16">
            <div>
               <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-2">
                  Latest <span className="text-neutral-700">Drops</span>
               </h2>
            </div>
            <Link to="/category/hoodies" className="text-white border-b border-white/30 pb-1 hover:text-red-600 hover:border-red-600 transition-colors uppercase tracking-widest text-xs font-bold hidden md:block">
               View All
            </Link>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {products.slice(0, 8).map((product, i) => (
               <ProductCard key={product.id} product={product} index={i} />
            ))}
         </div>
      </section>

      {/* 6. CINEMATIC OUTRO */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-t border-white/10">
         <div className="absolute inset-0 z-0">
             <video 
               autoPlay 
               muted 
               loop 
               playsInline
               className="w-full h-full object-cover opacity-40 grayscale"
             >
               <source src="https://videos.pexels.com/video-files/5325004/5325004-uhd_2560_1440_25fps.mp4" type="video/mp4" />
             </video>
             <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
         </div>
         
         <div className="relative z-10 text-center space-y-8 px-6">
            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mx-auto backdrop-blur-md cursor-pointer hover:bg-white hover:text-black transition-all group">
               <Play className="fill-current ml-1" />
            </div>
            <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter">
               Join The <br/> Movement
            </h2>
            <Link to="/about" className="inline-block bg-red-600 text-white px-10 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
               Read Manifesto
            </Link>
         </div>
      </section>

      <SocialStories />
    </div>
  );
};
