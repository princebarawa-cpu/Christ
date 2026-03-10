import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, Sparkles, Loader2 } from 'lucide-react';
import { useUIStore } from '../store';
import { searchProducts } from '../services/gemini';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

export const SearchOverlay = () => {
  const { isSearchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      inputRef.current?.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (query.trim().length > 2) {
        setIsSearching(true);
        const searchResults = await searchProducts(query);
        setResults(searchResults);
        setIsSearching(false);
      } else {
        setResults([]);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-brand-white z-[110] flex flex-col"
        >
          <div className="container mx-auto px-4 py-8 flex flex-col h-full">
            <div className="flex items-center justify-between mb-12">
              <div className="flex items-center gap-4 flex-1 max-w-2xl">
                <Search className="w-6 h-6 opacity-40" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What should I wear to church?"
                  className="w-full bg-transparent border-none text-2xl font-serif italic outline-none placeholder:opacity-20"
                />
                {isSearching && <Loader2 className="w-5 h-5 animate-spin opacity-40" />}
              </div>
              <button 
                onClick={() => setSearchOpen(false)}
                className="p-3 hover:bg-brand-black/5 rounded-full transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              {results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {results.map((product) => (
                    <Link 
                      key={product.id}
                      to={`/shop/${product.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex gap-4 group"
                    >
                      <div className="w-24 h-32 bg-brand-beige rounded-xl overflow-hidden flex-shrink-0">
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex flex-col justify-center gap-1">
                        <h3 className="text-sm font-bold uppercase tracking-widest">{product.name}</h3>
                        <p className="text-xs opacity-40 uppercase tracking-widest">{product.category}</p>
                        <p className="text-sm font-bold mt-1">KSh {product.priceKES.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : query.length > 2 && !isSearching ? (
                <div className="flex flex-col items-center justify-center h-64 text-center gap-4">
                  <p className="text-lg font-serif italic opacity-40">No results found for "{query}"</p>
                  <button onClick={() => setQuery('')} className="text-xs font-bold uppercase tracking-widest underline underline-offset-8">Clear Search</button>
                </div>
              ) : (
                <div className="flex flex-col gap-12">
                  <section>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 mb-6">Popular Searches</h4>
                    <div className="flex flex-wrap gap-3">
                      {["Church Hoodie", "Modest Summer", "New Arrivals", "Scripture Tees", "Accessories"].map((tag) => (
                        <button 
                          key={tag}
                          onClick={() => setQuery(tag)}
                          className="px-6 py-3 bg-brand-beige/50 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-brand-black hover:text-brand-white transition-all"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </section>
                  
                  <section className="bg-brand-black text-brand-white p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-brand-white/10 rounded-full flex items-center justify-center">
                        <Sparkles className="w-8 h-8 text-brand-silver" />
                      </div>
                      <div>
                        <h3 className="text-xl font-serif font-bold italic">AI Smart Search</h3>
                        <p className="text-sm opacity-60">Try searching for styles like "What should I wear for Sunday service?"</p>
                      </div>
                    </div>
                    <ArrowRight className="w-8 h-8 opacity-20 hidden md:block" />
                  </section>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
