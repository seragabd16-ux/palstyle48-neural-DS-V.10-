
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sun, Moon, Search, ShieldCheck, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Logo } from './Logo';
import { motion } from 'framer-motion';

export const Navbar: React.FC = () => {
  const { cart, theme, toggleTheme, toggleMenu, isMenuOpen, toggleCart, currency, setCurrency, toggleSearch } = useStore();
  const MotionNav = motion.nav as any;

  return (
    <MotionNav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
      className="fixed top-0 left-0 w-full z-[110] backdrop-blur-xl bg-core-bg/80 border-b border-[var(--border-line)] transition-colors duration-500 support-[backdrop-filter]:bg-core-bg/60"
    >
      <div className="container-fluid h-20 md:h-24 flex items-center justify-between relative px-4 md:px-8">
        
        {/* Left: Professional 3-Line Menu Trigger */}
        <div className="flex items-center gap-4 md:gap-6 flex-1">
          <button 
             onClick={toggleMenu} 
             className="group flex flex-col justify-center items-center w-12 h-12 cursor-pointer relative text-core-text hover:bg-white/5 rounded-full transition-colors"
             aria-label="Menu"
          >
             {/* Animated Hamburger Lines */}
             <span className={`block h-[2px] w-6 md:w-8 bg-current transition-all duration-300 ease-out absolute ${
               isMenuOpen ? 'rotate-45 delay-75' : '-translate-y-1.5 group-hover:-translate-y-2'
             }`} />
             <span className={`block h-[2px] w-4 md:w-6 bg-current transition-all duration-200 ease-out absolute ${
               isMenuOpen ? 'opacity-0 w-0' : 'opacity-100 group-hover:w-8'
             }`} />
             <span className={`block h-[2px] w-6 md:w-8 bg-current transition-all duration-300 ease-out absolute ${
               isMenuOpen ? '-rotate-45 delay-75' : 'translate-y-1.5 group-hover:translate-y-2'
             }`} />
          </button>
          
          <button 
            onClick={toggleSearch}
            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-line)] hover:bg-core-text hover:text-core-bg transition-all group"
          >
            <Search size={14} className="text-core-text group-hover:text-core-bg" />
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60 group-hover:opacity-100 text-core-text group-hover:text-core-bg">
              Search Archive
            </span>
          </button>
        </div>

        {/* Center: Identity */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
          <Link to="/" className="block group p-2">
            <Logo className="h-6 md:h-10 transition-transform duration-500 group-hover:scale-105" />
          </Link>
        </div>

        {/* Right: User Ops & Settings */}
        <div className="flex items-center gap-3 md:gap-4 flex-1 justify-end">
          
          {/* Admin Command Link */}
          <Link 
            to="/admin" 
            className="flex items-center gap-2 px-3 py-1.5 md:px-4 md:py-2 rounded-full bg-red-900/10 border border-red-900/30 text-red-600 hover:bg-red-600 hover:text-white transition-all group mr-1 md:mr-2"
          >
              <ShieldCheck size={14} />
              <span className="text-[9px] font-black uppercase tracking-widest">Agency OS</span>
          </Link>

          <Link 
            to="/account" 
            className="hidden md:flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-[var(--border-line)] text-core-text hover:bg-core-text hover:text-core-bg transition-all hover:scale-105 active:scale-95"
          >
            <User className="w-4 h-4 md:w-5 md:h-5" />
          </Link>

          <div className="hidden md:flex items-center p-1 rounded-full border border-[var(--border-line)] bg-core-card">
             <button 
               onClick={() => setCurrency(currency === 'USD' ? 'TRY' : 'USD')}
               className="w-8 h-8 rounded-full flex items-center justify-center text-[9px] font-black text-core-sec hover:text-core-text transition-colors"
             >
                {currency}
             </button>
             <button 
               onClick={toggleTheme}
               className="w-8 h-8 rounded-full flex items-center justify-center bg-core-text text-core-bg transition-all shadow-md"
             >
               {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
             </button>
          </div>

          <button 
             onClick={toggleCart} 
             className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-[var(--border-line)] text-core-text hover:bg-core-text hover:text-core-bg transition-all hover:scale-105 active:scale-95"
          >
            <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 text-white text-[8px] font-black w-4 h-4 rounded-full bg-brand-red flex items-center justify-center shadow-lg border border-core-bg">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </MotionNav>
  );
};
