import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Truck, 
  RotateCcw, 
  ShoppingBag,
  Heart,
  Share2,
  Check
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Product } from '../types';

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart } = useStore();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      if (foundProduct.colors && foundProduct.colors.length > 0) {
        setSelectedColor(foundProduct.colors[0]);
      }
    }
    window.scrollTo(0, 0);
  }, [id, products]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-brand-red text-white rounded-full hover:bg-brand-red/80 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const images = product.colorImages && selectedColor 
    ? product.colorImages[selectedColor] || [product.image]
    : [product.image];

  const handleAddToCart = () => {
    addToCart(product, selectedSize, { color: selectedColor });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-white/60 hover:text-white mb-8 transition-colors group"
      >
        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-white/5 border border-white/10 group">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[currentImageIndex]}
                src={images[currentImageIndex]}
                alt={product.name}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            
            {images.length > 1 && (
              <>
                <button 
                  onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button 
                  onClick={() => setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative w-24 aspect-square rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                    currentImageIndex === idx ? 'border-brand-red scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <div className="flex items-center gap-2 text-brand-red font-mono text-sm mb-2">
              <span className="uppercase tracking-widest">{product.category}</span>
              <span className="w-1 h-1 rounded-full bg-brand-red" />
              <span>IN STOCK</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-white/40 text-sm">(48 Reviews)</span>
            </div>
            <div className="text-3xl font-bold text-white">
              ${product.price.toFixed(2)}
            </div>
          </div>

          <div className="space-y-8 mb-10">
            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="block text-sm font-medium text-white/60 mb-4 uppercase tracking-wider">
                  Color: <span className="text-white">{selectedColor}</span>
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        setSelectedColor(color);
                        setCurrentImageIndex(0);
                      }}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color ? 'border-brand-red scale-110' : 'border-white/10 hover:border-white/30'
                      }`}
                      style={{ 
                        backgroundColor: color.toLowerCase(),
                        boxShadow: selectedColor === color ? '0 0 15px rgba(239, 68, 68, 0.4)' : 'none'
                      }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-medium text-white/60 uppercase tracking-wider">
                  Size: <span className="text-white">{selectedSize}</span>
                </label>
                <button className="text-xs text-brand-red hover:underline uppercase tracking-widest">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {['S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-xl font-bold transition-all border ${
                      selectedSize === size 
                        ? 'bg-brand-red border-brand-red text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]' 
                        : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`flex-1 flex items-center justify-center gap-3 py-5 rounded-2xl font-bold text-lg transition-all ${
                isAdded 
                  ? 'bg-green-600 text-white' 
                  : 'bg-white text-black hover:bg-brand-red hover:text-white'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-6 h-6" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-6 h-6" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
            <button className="p-5 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
              <Heart className="w-6 h-6" />
            </button>
            <button className="p-5 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
              <Share2 className="w-6 h-6" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 mb-10">
            <div className="flex flex-col items-center text-center gap-2">
              <Truck className="w-5 h-5 text-brand-red" />
              <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2 border-x border-white/10">
              <ShieldCheck className="w-5 h-5 text-brand-red" />
              <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Secure Pay</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <RotateCcw className="w-5 h-5 text-brand-red" />
              <span className="text-[10px] uppercase tracking-widest text-white/60 font-bold">Easy Returns</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-6">
            <div className="border-t border-white/10 pt-8">
              <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Description</h3>
              <p className="text-white/60 leading-relaxed">
                {product.description}
              </p>
            </div>
            {product.details && (
              <div className="border-t border-white/10 pt-8">
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wider">Details & Care</h3>
                <ul className="grid grid-cols-2 gap-y-3 gap-x-6">
                  {product.details.map((detail, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-red" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
