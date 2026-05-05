
import React from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingBag, User, Radio, Box, Zap, Grid } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export const MobileHUD: React.FC = () => {
  const { cart, toggleCart, toggleMenu, isAdmin, toggleSearch } = useStore();
  const MotionDiv = motion.div as any;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] md:hidden w-[94%]">
      <MotionDiv 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/60 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-3 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
      >
        <button onClick={toggleMenu} className="w-14 h-14 flex items-center justify-center text-white/50 hover:text-white transition-colors">
          <Grid size={22} />
        </button>
        
        <button onClick={toggleSearch} className="w-14 h-14 flex items-center justify-center text-white/50 hover:text-white transition-colors">
          <Search size={22} />
        </button>
        
        {/* Core Tactical Hub Button - Switched to Brand Red */}
        <Link to={isAdmin ? "/admin" : "/"}>
           <MotionDiv 
             whileTap={{ scale: 0.8 }}
             animate={{ boxShadow: ["0 0 0px rgba(220,38,38,0)", "0 0 20px rgba(220,38,38,0.4)", "0 0 0px rgba(220,38,38,0)"] }}
             transition={{ duration: 2, repeat: Infinity }}
             className="w-18 h-18 bg-brand-red rounded-full flex items-center justify-center border-4 border-black -mt-10"
           >
             <Zap className="text-white fill-current" size={28} />
           </MotionDiv>
        </Link>

        <button onClick={toggleCart} className="w-14 h-14 flex items-center justify-center text-white/50 hover:text-white transition-colors relative">
          <ShoppingBag size={22} />
          {cart.length > 0 && <span className="absolute top-3 right-3 w-2 h-2 bg-brand-red rounded-full shadow-[0_0_10px_#dc2626]" />}
        </button>

        <Link to="/admin" className="w-14 h-14 flex items-center justify-center text-white/50 hover:text-white transition-colors">
          <User size={22} />
        </Link>
      </MotionDiv>
    </div>
  );
};
