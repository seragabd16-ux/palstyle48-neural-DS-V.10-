
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { KufiyaOverlay } from './KufiyaOverlay';
import { Snowflake, ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const MenuOverlay: React.FC = () => {
  const { isMenuOpen, toggleMenu, theme, setLanguage } = useStore();

  const categories = [
    { name: 'Winter Clothes', path: '/category/Winter Clothes' },
    { name: 'Summer Clothes', path: '/category/Summer Clothes' },
    { name: 'Sport Clothes', path: '/category/Sport Clothes' },
    { name: 'Kufiya', path: '/category/Kufiya' },
    { name: 'Handmade', path: '/category/Handmade' },
    { name: 'Accessories', path: '/category/Accessories' },
    { name: 'Digital Product', path: '/category/Digital Product' },
  ];

  const mainLinks = [
    { name: 'Home', ar: 'الرئيسية', path: '/', i: '01' },
    { name: 'Shop All', ar: 'المتجر', path: '/category/Collection', i: '02' },
    { name: 'Custom Studio', ar: 'صمم', path: '/custom-print', i: '03' },
    { name: 'About', ar: 'قصتنا', path: '/about', i: '04' },
    { name: 'Account', ar: 'حسابي', path: '/account', i: '05' },
  ];

  const menuVariants = {
    closed: { opacity: 0, y: "-100%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } },
    open: { opacity: 1, y: "0%", transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }
  };

  const containerVariants = {
    closed: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
    open: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 50 },
    open: { opacity: 1, y: 0 }
  };

  const MotionDiv = motion.div as any;
  const MotionLink = motion(Link) as any;

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <MotionDiv
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className={`fixed inset-0 z-[100] flex flex-col h-screen overflow-hidden ${
            theme === 'dark' ? 'bg-[#111]' : 'bg-[#FAFAFA]'
          }`}
        >
          {/* Background Ambient */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
             <KufiyaOverlay />
          </div>

          {/* Spacer for Navbar */}
          <div className="h-24 shrink-0" />

          <MotionDiv 
            variants={containerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="flex-1 px-6 md:px-16 lg:px-24 overflow-y-auto pb-12"
          >
             <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 pt-8">
                
                {/* Column 1: MAIN NAVIGATION */}
                <div className="lg:col-span-5 flex flex-col space-y-4">
                   {mainLinks.map((link) => (
                      <MotionLink 
                        key={link.name}
                        variants={itemVariants}
                        to={link.path} 
                        onClick={toggleMenu}
                        className="group flex items-baseline gap-6 py-2 border-b border-transparent hover:border-white/10 transition-all duration-300"
                      >
                         <span className="text-xs font-mono text-brand-red opacity-80 translate-y-[-20px]">{link.i}</span>
                         <div className="flex flex-col">
                             <span className={`text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.85] transition-colors duration-300 ${
                                theme === 'dark' 
                                ? 'text-white group-hover:text-brand-red' 
                                : 'text-[#292929] group-hover:text-brand-red'
                             }`}>
                               {link.name}
                             </span>
                             <span className="text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-neutral-500 font-mono tracking-widest uppercase mt-2 transform translate-x-2">
                                {link.ar} // Navigate
                             </span>
                         </div>
                      </MotionLink>
                   ))}
                </div>

                {/* Column 2: SECTORS */}
                <div className="lg:col-span-3 lg:border-l border-white/5 lg:pl-12 pt-4 flex flex-col items-start">
                   <MotionDiv variants={itemVariants} className="mb-8 flex items-center gap-3">
                      <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                      <h4 className="text-xs font-black uppercase tracking-[0.3em] opacity-50">Sectors</h4>
                   </MotionDiv>
                   
                   <div className="space-y-4 w-full">
                      {categories.map((cat, i) => (
                         <MotionLink 
                           key={cat.name}
                           variants={itemVariants}
                           to={cat.path}
                           onClick={toggleMenu}
                           className={`group flex items-center justify-between w-full py-2 border-b border-dashed border-white/5 hover:border-brand-red/30 transition-all ${
                              theme === 'dark' ? 'text-neutral-400 hover:text-white' : 'text-neutral-600 hover:text-black'
                           }`}
                         >
                            <span className="text-sm font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform duration-300">{cat.name}</span>
                            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300 text-brand-red" />
                         </MotionLink>
                      ))}
                   </div>
                </div>

                {/* Column 3: FEATURED */}
                <div className="lg:col-span-4 hidden lg:block pt-4">
                    <MotionDiv 
                       variants={itemVariants}
                       className={`relative rounded-3xl overflow-hidden aspect-[4/5] group cursor-pointer border ${
                       theme === 'dark' ? 'border-white/10 bg-black' : 'border-black/5 bg-white'
                    }`}>
                       <img 
                          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000" 
                          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-700"
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                       
                       <div className="absolute bottom-0 left-0 w-full p-8">
                           <div className="flex items-center gap-3 mb-4">
                              <Snowflake className="text-brand-red" size={20} />
                              <span className="text-xs font-black text-white uppercase tracking-widest">Featured</span>
                           </div>
                           <h3 className="text-3xl font-black text-white uppercase tracking-tighter mb-4 leading-none">Winter Clothes <br/> <span className="text-neutral-400">Archive</span></h3>
                           
                           <Link 
                              to="/category/Winter Clothes" 
                              onClick={toggleMenu}
                              className="inline-flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all"
                           >
                              Explore <ArrowUpRight size={14} />
                           </Link>
                       </div>
                    </MotionDiv>
                </div>

             </div>
          </MotionDiv>

          {/* Footer Bar */}
          <div className={`py-6 px-6 md:px-16 lg:px-24 border-t relative z-20 shrink-0 ${
             theme === 'dark' ? 'bg-[#161616] border-white/5' : 'bg-white border-black/5'
          }`}>
             <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest opacity-60">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                   <span>System Online</span>
                   <span className="w-px h-3 bg-current" />
                   <span>Palstyle48 OS v4.5</span>
                </div>

                <div className="flex items-center gap-8">
                   <Link 
                     to="/admin" 
                     onClick={toggleMenu}
                     className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-red-600 hover:text-red-400 transition-colors"
                   >
                     <ShieldCheck size={14} />
                     Agency OS
                   </Link>
                   <div className="w-px h-3 bg-current opacity-20" />
                   {['EN', 'AR', 'TR'].map(lang => (
                      <button 
                        key={lang} 
                        onClick={() => setLanguage(lang.toLowerCase() as any)}
                        className={`text-xs font-black hover:text-brand-red transition-colors ${
                           theme === 'dark' ? 'text-white' : 'text-black'
                        }`}
                      >
                         {lang}
                      </button>
                   ))}
                </div>
             </div>
          </div>

        </MotionDiv>
      )}
    </AnimatePresence>
  );
};
