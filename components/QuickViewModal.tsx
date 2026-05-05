import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, MessageCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, setCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = React.useState('M');

  useEffect(() => {
    if (quickViewProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        onClick={closeQuickView}
      >
        <motion.div
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-core-card shadow-2xl md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={closeQuickView}
            className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition-colors hover:bg-brand-red"
          >
            <X size={20} />
          </button>

          {/* Image Section */}
          <div className="relative w-full bg-black/5 md:w-1/2">
            <div className="aspect-square md:aspect-auto md:h-full">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="flex w-full flex-col justify-between p-8 md:w-1/2">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="font-sans text-2xl font-bold text-core-text md:text-3xl">
                  {quickViewProduct.name}
                </h2>
                <p className="font-mono text-xl text-brand-red">
                  ${quickViewProduct.price.toFixed(2)}
                </p>
              </div>

              <div className="h-px w-full bg-core-border" />

              <div className="flex flex-col gap-2">
                <h3 className="font-sans text-sm font-semibold uppercase tracking-wider text-core-sec">
                  Description
                </h3>
                <p className="font-sans text-sm leading-relaxed text-core-text/80">
                  {quickViewProduct.description}
                </p>
              </div>

              {/* Variant Selectors (Mocked) */}
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-sm font-semibold uppercase tracking-wider text-core-sec">
                    Size
                  </span>
                  <div className="flex gap-2">
                    {['S', 'M', 'L', 'XL'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`flex h-10 w-10 items-center justify-center rounded-md border font-mono text-sm transition-colors ${
                          selectedSize === size 
                            ? 'border-brand-red text-brand-red bg-brand-red/10' 
                            : 'border-core-border hover:border-brand-red hover:text-brand-red'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <button 
                onClick={() => {
                  addToCart(quickViewProduct, selectedSize);
                  closeQuickView();
                  setCartOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-red py-4 font-sans text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-red-700"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <button 
                onClick={() => {
                  const message = `Hello, I want to order ${quickViewProduct.name} (Size: ${selectedSize}) - ${window.location.origin}/product/${quickViewProduct.id}`;
                  window.open(`https://wa.me/1234567890?text=${encodeURIComponent(message)}`, '_blank');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-core-border bg-transparent py-4 font-sans text-sm font-bold uppercase tracking-wider text-core-text transition-colors hover:border-green-500 hover:text-green-500"
              >
                <MessageCircle size={18} />
                Order via WhatsApp
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
