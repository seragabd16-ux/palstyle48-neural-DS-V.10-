
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { useStore } from '../store/useStore';

const IMAGES = [
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600',
  'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=600',
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600',
  'https://images.unsplash.com/photo-1533158388470-9a56699990c6?q=80&w=600',
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600',
  'https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=600'
];

export const InstagramRibbon: React.FC = () => {
  const { theme } = useStore();
  const MotionDiv = motion.div as any;

  return (
    <div className={`py-12 border-y overflow-hidden relative z-20 ${
       theme === 'dark' ? 'bg-neutral-950 border-white/5' : 'bg-neutral-50 border-black/5'
    }`}>
       <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black via-black/50 to-transparent z-10 pointer-events-none" />
       <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black via-black/50 to-transparent z-10 pointer-events-none" />

       <div className="flex items-center justify-between px-12 mb-8 relative z-20">
          <div className="flex items-center gap-3">
             <Instagram className="text-brand-red" size={20} />
             <span className="text-xs font-black uppercase tracking-[0.3em] text-neutral-500">Live Feed @PALSTYLE48</span>
          </div>
          <a href="https://instagram.com" target="_blank" className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest hover:text-brand-red transition-colors">
             Join 48K+ Followers <ArrowUpRight size={14} />
          </a>
       </div>

       <div className="flex overflow-hidden">
          <MotionDiv 
            className="flex gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
             {[...IMAGES, ...IMAGES, ...IMAGES].map((src, i) => (
                <div key={i} className="relative w-64 h-64 flex-shrink-0 group overflow-hidden rounded-xl cursor-pointer">
                   <img src={src} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" loading="lazy" />
                   <div className="absolute inset-0 bg-brand-red/80 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Instagram className="text-white drop-shadow-lg" size={32} />
                   </div>
                </div>
             ))}
          </MotionDiv>
       </div>
    </div>
  );
};
