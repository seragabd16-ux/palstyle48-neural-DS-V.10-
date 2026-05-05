
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Camera, Maximize2 } from 'lucide-react';

const IMAGES = [
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_8355.jpg?v=1767780855', alt: 'Studio Shot 1', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_9144_1.jpg?v=1767615748', alt: 'Street 1', span: '' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_8347.jpg?v=1767780855', alt: 'Back Detail', span: '' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_9318.jpg?v=1767615748', alt: 'Texture', span: '' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_8340.jpg?v=1767780855', alt: 'Lifestyle', span: 'md:col-span-2 md:row-span-2' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/IMG_9146.jpg?v=1767615748', alt: 'Detail 2', span: '' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/51.png?v=1767615734', alt: 'Product Flat', span: '' },
  { src: 'https://cdn.shopify.com/s/files/1/0744/9110/1383/files/59.png?v=1767810039', alt: 'Accessory', span: '' }
];

const GalleryItem: React.FC<{ img: typeof IMAGES[0]; index: number; theme: string }> = ({ img, index, theme }) => {
  const [inView, setInView] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const MotionDiv = motion.div as any;
  const MotionImg = motion.img as any;

  return (
    <MotionDiv 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "100px" }}
      onViewportEnter={() => setInView(true)}
      transition={{ delay: index * 0.05, duration: 0.8 }}
      className={`relative overflow-hidden rounded-2xl transition-all duration-500 group/item hover:!opacity-100 group-hover/grid:opacity-30 ${
         img.span
      } ${theme === 'dark' ? 'bg-neutral-900' : 'bg-neutral-100'}`}
    >
       <div className={`absolute inset-0 transition-opacity duration-700 ${isLoaded ? 'opacity-0' : 'opacity-100'} ${theme === 'dark' ? 'bg-neutral-800' : 'bg-neutral-200'}`} />

       {inView && (
         <MotionImg 
           src={img.src} 
           alt={img.alt}
           loading="lazy"
           decoding="async"
           onLoad={() => setIsLoaded(true)}
           className={`w-full h-full object-cover transition-all duration-1000 ease-out group-hover/item:scale-105 grayscale group-hover/item:grayscale-0 ${
             isLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-lg'
           }`}
         />
       )}
       
       {/* Hover Overlay */}
       <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/20 text-white transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300">
             <Maximize2 size={24} />
          </div>
       </div>
    </MotionDiv>
  );
};

export const Gallery: React.FC = () => {
  const { theme } = useStore();

  return (
    <section className={`py-32 ${theme === 'dark' ? 'bg-core-bg' : 'bg-core-bg'}`}>
      <div className="max-w-[1800px] mx-auto px-6">
        <div className={`flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b pb-8 ${theme === 'dark' ? 'border-neutral-800/20' : 'border-neutral-200'}`}>
           <div>
              <div className="flex items-center gap-3 mb-4">
                 <Camera size={20} className="text-brand-red" />
                 <span className="text-[10px] font-black uppercase tracking-[0.4em] text-neutral-500">Visual Archive</span>
              </div>
              <h2 className={`text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                 PalStyle <span className="text-brand-red italic">Vision</span>
              </h2>
           </div>
           <div className="text-right">
              <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 max-w-sm ml-auto">
                 Capturing the essence of resistance through the lens of luxury. 
                 Witness the collection in its natural habitat.
              </p>
              <div className="mt-4 flex gap-2 justify-end">
                 <div className="w-2 h-2 bg-brand-red rounded-full animate-pulse" />
                 <span className="text-[9px] font-black uppercase text-brand-red tracking-widest">Live Feed</span>
              </div>
           </div>
        </div>

        <div className="group/grid grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[300px]">
           {IMAGES.map((img, i) => (
              <GalleryItem key={i} img={img} index={i} theme={theme} />
           ))}
        </div>
      </div>
    </section>
  );
};
