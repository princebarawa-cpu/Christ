import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../types';
import { cn } from '../lib/utils';

export const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');

  const filteredProducts = useMemo(() => {
    if (!category) return PRODUCTS;
    if (category === 'new') return PRODUCTS.filter(p => p.newArrival);
    if (category === 'sale') return PRODUCTS.filter(p => p.sale);
    return PRODUCTS.filter(p => p.category === category);
  }, [category]);

  const categories = [
    { 
      id: null, 
      label: 'All Collections',
      description: 'Explore our complete range of faith-inspired luxury streetwear, designed for the modern believer.'
    },
    { 
      id: 'new', 
      label: 'New Arrivals',
      description: 'The latest drops. Fresh designs rooted in timeless truths and contemporary aesthetics.'
    },
    { 
      id: 'hoodies', 
      label: 'Hoodies',
      description: 'Heavyweight comfort and premium craftsmanship for those who walk in grace every day.'
    },
    { 
      id: 't-shirts', 
      label: 'T-Shirts',
      description: 'Essential organic cotton tees featuring minimalist designs and powerful scripture.'
    },
    { 
      id: 'jackets', 
      label: 'Jackets',
      description: 'Protective outerwear designed to be your armor in the world, combining style with purpose.'
    },
    { 
      id: 'accessories', 
      label: 'Accessories',
      description: 'Subtle yet bold reminders of your faith, crafted with high-quality materials.'
    },
    { 
      id: 'sale', 
      label: 'Sale',
      description: 'Limited opportunities to own our premium pieces at exclusive, reduced prices.'
    },
  ];

  const currentCategory = categories.find(c => c.id === category) || categories[0];

  return (
    <div className="container mx-auto px-4 py-24">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col gap-6 text-center max-w-3xl mx-auto">
          <motion.div
            key={currentCategory.id || 'all-header'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Collections</span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold italic tracking-tight">
              {currentCategory.label}
            </h1>
            <p className="text-sm md:text-base opacity-60 max-w-xl mx-auto leading-relaxed font-medium italic">
              "{currentCategory.description}"
            </p>
            <div className="h-px w-12 bg-brand-black/10 mx-auto mt-2" />
            <p className="text-[10px] opacity-40 uppercase tracking-[0.2em] font-bold">
              {filteredProducts.length} Premium Pieces
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 border-b border-brand-black/5 pb-8">
          {categories.map((cat) => (
            <button
              key={cat.id || 'all'}
              onClick={() => {
                if (cat.id) {
                  setSearchParams({ category: cat.id });
                } else {
                  setSearchParams({});
                }
              }}
              className={cn(
                "px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all cursor-pointer",
                (category === cat.id || (!category && !cat.id))
                  ? "bg-brand-black text-brand-white"
                  : "bg-brand-beige/50 text-brand-black hover:bg-brand-beige"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-24 text-center flex flex-col items-center gap-4">
            <p className="text-lg font-serif italic opacity-40">No products found in this category.</p>
            <button 
              onClick={() => setSearchParams({})}
              className="text-xs font-bold uppercase tracking-widest underline underline-offset-8"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
