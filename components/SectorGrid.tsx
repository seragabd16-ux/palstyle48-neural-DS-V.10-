import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const sectors = [
  {
    id: 'hoodies',
    title: 'Heavy Armor',
    subtitle: 'هودي',
    category: 'Hoodies',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
  },
  {
    id: 'tshirts',
    title: 'Light Infantry',
    subtitle: 'تي شيرت',
    category: 'T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'kufiya',
    title: 'Heritage',
    subtitle: 'كوفية',
    category: 'Kufiyas',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'accessories',
    title: 'Artifacts',
    subtitle: 'إكسسوارات',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'bags',
    title: 'Cargo',
    subtitle: 'حقائب',
    category: 'Bags',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1',
  },
  {
    id: 'custom',
    title: 'Custom Studio',
    subtitle: 'استوديو',
    category: 'Custom',
    image: 'https://images.unsplash.com/photo-1626784215001-07e6b0105307?q=80&w=1000&auto=format&fit=crop',
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    link: '/custom-print'
  }
];

export const SectorGrid: React.FC = () => {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-[1800px] mx-auto">
      <div className="mb-16 flex justify-between items-end">
        <div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter mb-2">
            Sector <span className="text-neutral-700">Grid</span>
          </h2>
          <p className="text-neutral-500 font-mono text-xs uppercase tracking-widest">
            Select your operational gear
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[300px] md:auto-rows-[400px]">
        {sectors.map((sector, index) => (
          <motion.div
            key={sector.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative group overflow-hidden rounded-2xl ${sector.colSpan} ${sector.rowSpan}`}
          >
            <Link to={sector.link || `/category/${sector.category.toLowerCase()}`} className="block w-full h-full">
              <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
              
              <img 
                src={sector.image} 
                alt={sector.title}
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-20" />
              
              <div className="absolute bottom-0 left-0 p-8 z-30 w-full flex justify-between items-end">
                <div>
                  <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter group-hover:text-red-500 transition-colors duration-300">
                    {sector.title}
                  </h3>
                  <p className="text-4xl md:text-5xl lg:text-6xl font-black text-neutral-500/50 uppercase -mt-8 -z-10 relative group-hover:text-neutral-400/50 transition-colors duration-300">
                    {sector.subtitle}
                  </p>
                </div>
                
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:text-black transition-all duration-300 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowRight size={20} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
