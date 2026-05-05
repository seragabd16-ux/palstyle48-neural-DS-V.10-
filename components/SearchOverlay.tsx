
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight, Activity, Terminal } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, toggleSearch, products, theme } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(products);

  // Focus trap and reset on open
  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      setResults([]);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isSearchOpen]);

  // Live Filtering Logic with improved partial/multi-term matching
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    
    const lowerQuery = query.toLowerCase();
    const terms = lowerQuery.split(/\s+/).filter(t => t.length > 0);

    const filtered = products.filter(p => {
      const searchableText = `${p.name} ${p.description} ${p.category || ''}`.toLowerCase();
      // Returns true if EVERY term in the query matches something in the product text
      return terms.every(term => searchableText.includes(term));
    });
    
    setResults(filtered);
  }, [query, products]);

  const MotionDiv = motion.div as any;

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <MotionDiv
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`fixed inset-0 z-[150] flex flex-col ${theme === 'dark' ? 'bg-black/95' : 'bg-white/95'} backdrop-blur-xl`}
        >
          {/* Header / Input Area */}
          <div className={`px-6 py-8 border-b ${theme === 'dark' ? 'border-white/10' : 'border-black/5'}`}>
             <div className="max-w-5xl mx-auto relative flex items-center gap-6">
                <Search className={`w-8 h-8 ${theme === 'dark' ? 'text-white' : 'text-black'}`} />
                <input 
                  autoFocus
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH CATALOG // KEYWORD OR ID..."
                  className={`w-full bg-transparent text-2xl md:text-4xl font-black uppercase tracking-tight outline-none placeholder:text-neutral-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}
                />
                <button 
                  onClick={toggleSearch} 
                  className={`p-2 rounded-full border transition-all ${theme === 'dark' ? 'border-white/20 hover:bg-white hover:text-black' : 'border-black/20 hover:bg-black hover:text-white'}`}
                >
                   <X size={24} />
                </button>
             </div>
          </div>

          {/* Results Area */}
          <div className="flex-1 overflow-y-auto px-6 py-12">
             <div className="max-w-5xl mx-auto">
                
                {/* Status Bar */}
                <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-neutral-500 mb-8">
                   <span className="flex items-center gap-2"><Terminal size={12} /> System Ready</span>
                   <span className="w-[1px] h-3 bg-neutral-700" />
                   <span>{results.length} Matches Found</span>
                </div>

                {results.length > 0 ? (
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {results.map((product, i) => (
                        <MotionDiv
                           key={product.id}
                           initial={{ opacity: 0, y: 20 }}
                           animate={{ opacity: 1, y: 0 }}
                           transition={{ delay: i * 0.05 }}
                           className={`group flex items-start gap-4 p-4 rounded-2xl border transition-all ${
                              theme === 'dark' 
                                ? 'bg-neutral-900/40 border-white/5 hover:border-white/20' 
                                : 'bg-neutral-50 border-black/5 hover:border-black/20'
                           }`}
                        >
                           <div className="w-20 h-24 bg-neutral-800 rounded-lg overflow-hidden shrink-0">
                              <img 
                                src={product.image} 
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" 
                                loading="lazy"
                                decoding="async"
                              />
                           </div>
                           <div className="flex-1">
                              <h4 className={`text-sm font-black uppercase leading-tight mb-1 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                                 <Link to={`/product/${product.id}`} onClick={toggleSearch}>
                                    {product.title || product.name}
                                 </Link>
                              </h4>
                              <p className="text-[10px] font-mono text-neutral-500 mb-2">${product.price}</p>
                              <Link 
                                to={`/product/${product.id}`} 
                                onClick={toggleSearch}
                                className="text-[10px] font-bold uppercase tracking-wider text-red-600 flex items-center gap-1 group-hover:translate-x-2 transition-transform"
                              >
                                 Access Item <ChevronRight size={10} />
                              </Link>
                           </div>
                        </MotionDiv>
                      ))}
                   </div>
                ) : (
                   query && (
                     <div className="text-center py-20 opacity-30">
                        <Activity size={64} className="mx-auto mb-4" />
                        <p className="text-sm font-black uppercase tracking-[0.5em]">No Data Found</p>
                     </div>
                   )
                )}

                {!query && (
                   <div className="opacity-40">
                      <p className="text-[10px] font-black uppercase tracking-widest mb-6">Popular Searches</p>
                      <div className="flex flex-wrap gap-4">
                         {['HOODIE', 'KUFIYA', 'MAP', 'SUMMER', 'BLACK'].map(tag => (
                            <button 
                              key={tag} 
                              onClick={() => setQuery(tag)}
                              className="px-6 py-2 border border-neutral-500 rounded-full text-xs font-bold uppercase hover:bg-neutral-500 hover:text-white transition-all"
                            >
                               {tag}
                            </button>
                         ))}
                      </div>
                   </div>
                )}
             </div>
          </div>
        </MotionDiv>
      )}
    </AnimatePresence>
  );
};
