import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Plus, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useCartStore, useUIStore } from '../store';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[0], product.colors[0]);
    setCartOpen(true);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative flex flex-col gap-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/shop/${product.id}`} className="relative aspect-[4/5] overflow-hidden bg-brand-beige rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.img
            key={isHovered && product.images[1] ? 'back' : 'front'}
            src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.newArrival && (
            <span className="bg-brand-black text-brand-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">New</span>
          )}
          {product.sale && (
            <span className="bg-red-600 text-brand-white text-[10px] px-3 py-1 rounded-full uppercase tracking-widest font-bold">Sale</span>
          )}
        </div>

        {/* Scarcity Signal */}
        {product.stock <= 5 && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-brand-white/90 backdrop-blur-sm px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest text-red-600 flex items-center justify-between">
              <span>Only {product.stock} left</span>
              <span className="animate-pulse">Selling Fast</span>
            </div>
          </div>
        )}

        {/* Quick Add Button */}
        <button 
          onClick={handleQuickAdd}
          className="absolute bottom-4 right-4 p-3 bg-brand-black text-brand-white rounded-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
        >
          <Plus className="w-5 h-5" />
        </button>
      </Link>

      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-medium uppercase tracking-widest group-hover:underline underline-offset-4 decoration-brand-black/20">
            {product.name}
          </h3>
          <p className="text-sm font-bold">KSh {product.priceKES.toLocaleString()}</p>
        </div>
        <p className="text-[10px] text-brand-black/40 uppercase tracking-widest font-medium italic">
          {product.category} {product.scripture && `• ${product.scripture}`}
        </p>
      </div>
    </motion.div>
  );
};
