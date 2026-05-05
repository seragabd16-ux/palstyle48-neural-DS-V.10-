import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { openQuickView, addToCart, setCartOpen } = useStore();
  const navigate = useNavigate();
  const isLowStock = product.stock !== undefined && product.stock < 20;

  return (
    <motion.div 
      className="group relative flex flex-col overflow-hidden rounded-xl bg-core-card border border-core-border cursor-pointer"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <div className="relative aspect-square overflow-hidden bg-black/5">
        <motion.img 
          src={product.image} 
          alt={product.name} 
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        
        {isLowStock && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wider z-10 shadow-lg">
            Low Stock
          </div>
        )}

        {/* Dark Glassmorphism Overlay on Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-4 gap-2">
          
          {/* Quick View Button */}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 py-3 text-sm font-medium text-white transition-all hover:bg-white hover:text-black translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 active:scale-95"
            style={{ transitionDuration: '400ms', transitionDelay: '50ms' }}
            onClick={(e) => {
              e.stopPropagation();
              openQuickView(product);
            }}
          >
            <Eye size={18} />
            Quick View
          </button>

          {/* View Details Button */}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 py-3 text-sm font-medium text-white transition-all hover:bg-white hover:text-black translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 active:scale-95"
            style={{ transitionDuration: '400ms', transitionDelay: '100ms' }}
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
          >
            <ArrowRight size={18} />
            View Details
          </button>
          
          {/* Add to Cart Button */}
          <button
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-red py-3 text-sm font-medium text-white transition-all hover:bg-red-700 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 active:scale-95"
            style={{ transitionDuration: '400ms', transitionDelay: '150ms' }}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 'M'); // Default size
              setCartOpen(true);
            }}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
      
      <div className="p-4 flex flex-col gap-1">
        <h3 className="font-sans text-sm font-medium text-core-text truncate">{product.name}</h3>
        <p className="font-mono text-sm text-core-sec">${product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};
