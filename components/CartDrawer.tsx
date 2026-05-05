
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { X, Minus, Plus, ShoppingBag, Lock, Terminal, ShieldCheck, ArrowRight, Truck, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { generateCartAnalysis } from '../services/geminiService';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, toggleCart, removeFromCart, updateQuantity } = useStore();
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const [aiBrief, setAiBrief] = useState<string | null>(null);
  const [loadingBrief, setLoadingBrief] = useState(false);

  // Free Shipping Logic
  const FREE_SHIPPING_THRESHOLD = 200;
  const progress = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = FREE_SHIPPING_THRESHOLD - total;

  useEffect(() => {
    if (isCartOpen && cart.length > 0) {
      const getBrief = async () => {
        setLoadingBrief(true);
        const brief = await generateCartAnalysis(cart);
        setAiBrief(brief);
        setLoadingBrief(false);
      };
      getBrief();
    } else {
      setAiBrief(null);
    }
  }, [isCartOpen, cart.length]);

  const MotionDiv = motion.div as any;

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <MotionDiv
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150]"
          />
          
          {/* Drawer Container */}
          <MotionDiv
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[500px] bg-[#050505] border-l border-white/10 z-[160] flex flex-col shadow-2xl"
          >
            {/* 1. HEADER SECTOR */}
            <div className="flex-shrink-0 bg-[#080808] border-b border-white/5 relative z-20">
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
                        <span className="text-xs font-black tracking-[0.2em] uppercase text-white">Cart Inventory</span>
                        <span className="bg-white/10 text-white text-[9px] px-2 py-0.5 rounded-sm font-mono">{cart.length}</span>
                    </div>
                    <button onClick={toggleCart} className="text-neutral-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                        <X size={20} />
                    </button>
                </div>

                {/* Tactical Shipping Bar */}
                <div className="px-6 pb-6">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-400">
                           {remaining > 0 ? `Add $${remaining.toFixed(0)} for Free Deployment` : 'Priority Shipping Unlocked'}
                        </span>
                        <Truck size={12} className={remaining <= 0 ? 'text-green-500' : 'text-neutral-600'} />
                    </div>
                    <div className="h-[2px] w-full bg-neutral-900 overflow-hidden relative">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${progress}%` }}
                           className={`h-full absolute left-0 top-0 ${remaining <= 0 ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-600'}`}
                        />
                    </div>
                </div>
            </div>

            {/* 2. ITEMS SCROLL AREA */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#050505] relative">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-neutral-800 gap-6 opacity-60">
                  <div className="w-20 h-20 rounded-full border border-dashed border-neutral-800 flex items-center justify-center">
                     <ShoppingBag size={32} strokeWidth={1} />
                  </div>
                  <div className="text-center">
                     <p className="text-xs tracking-[0.3em] font-black uppercase text-neutral-500">Archive Empty</p>
                     <p className="text-[9px] text-neutral-700 mt-2 font-mono">NO ARTIFACTS SECURED</p>
                  </div>
                  <button onClick={toggleCart} className="px-8 py-3 bg-white/5 border border-white/10 text-neutral-400 text-[10px] uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                    Initiate Scan
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${(item as any).selectedSize}`} className="flex gap-5 group relative p-4 border border-transparent hover:border-white/5 hover:bg-white/[0.02] rounded-xl transition-all duration-300">
                    
                    {/* Image */}
                    <div className="w-24 h-32 bg-neutral-900 rounded-md overflow-hidden border border-white/5 relative shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                          <div className="flex justify-between items-start">
                             <h3 className="text-xs font-black text-white uppercase tracking-wide leading-relaxed max-w-[180px]">{item.name}</h3>
                             <button onClick={() => removeFromCart(item.id, (item as any).selectedSize)} className="text-neutral-700 hover:text-red-500 transition-colors p-1">
                                 <Trash2 size={12} />
                             </button>
                          </div>
                          <div className="flex gap-3 text-[9px] text-neutral-500 font-mono uppercase mt-2">
                              {item.selectedSize && <span className="border border-white/10 px-1.5 py-0.5 rounded">Size: {item.selectedSize}</span>}
                              {item.selectedColor && <span className="border border-white/10 px-1.5 py-0.5 rounded">Color: {item.selectedColor}</span>}
                          </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center bg-black border border-white/10 rounded-lg">
                          <button onClick={() => updateQuantity(item.id, (item as any).selectedSize, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center hover:text-white text-neutral-500 transition-colors"><Minus size={10}/></button>
                          <span className="w-8 text-center text-[10px] font-mono text-white border-x border-white/5 h-4 flex items-center justify-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, (item as any).selectedSize, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center hover:text-white text-neutral-500 transition-colors"><Plus size={10}/></button>
                        </div>
                        <p className="text-sm font-bold text-white font-mono tracking-tighter">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* 3. FOOTER & CHECKOUT */}
            <div className="bg-[#080808] border-t border-white/5 p-8 space-y-6 z-20">
              
              {/* AI Brief */}
              {cart.length > 0 && (
                <div className="flex gap-3 items-start p-4 bg-red-900/5 border border-red-900/20 rounded-xl">
                    <Terminal size={14} className="text-red-600 mt-0.5 shrink-0" />
                    <div className="flex-1">
                        <p className="text-[9px] font-bold text-red-600 uppercase tracking-widest mb-1">Tactical Analysis</p>
                        {loadingBrief ? (
                           <div className="h-3 w-3/4 bg-white/5 animate-pulse rounded" />
                        ) : (
                           <p className="text-[9px] text-neutral-400 italic leading-relaxed">"{aiBrief}"</p>
                        )}
                    </div>
                </div>
              )}

              <div className="space-y-3 pt-2">
                 <div className="flex justify-between items-center text-[10px] text-neutral-500 uppercase tracking-widest">
                    <span>Subtotal</span>
                    <span className="text-white font-mono text-xs">${total.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] text-neutral-500 uppercase tracking-widest">
                    <span>Shipping</span>
                    <span className="text-green-500 font-bold">{remaining <= 0 ? 'FREE' : 'CALCULATED AT NEXT STEP'}</span>
                 </div>
              </div>

              <Link 
                to="/checkout" 
                onClick={toggleCart}
                className={`group relative w-full bg-white text-black h-14 flex items-center justify-between px-6 font-black uppercase tracking-[0.2em] text-xs hover:bg-red-600 hover:text-white transition-all overflow-hidden rounded-xl ${
                   cart.length === 0 ? 'opacity-50 pointer-events-none grayscale' : ''
                }`}
              >
                 <span className="relative z-10 flex items-center gap-2"><Lock size={14} /> Secure Checkout</span>
                 <span className="relative z-10 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                    ${total.toFixed(2)} <ArrowRight size={14} />
                 </span>
                 <div className="absolute inset-0 bg-red-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
              </Link>
              
              <div className="flex justify-center gap-6 text-[8px] text-neutral-600 font-mono uppercase tracking-widest">
                  <span className="flex items-center gap-1"><ShieldCheck size={10} /> Encrypted 256-BIT</span>
                  <span className="flex items-center gap-1">Global Shipping</span>
              </div>
            </div>
          </MotionDiv>
        </>
      )}
    </AnimatePresence>
  );
};
