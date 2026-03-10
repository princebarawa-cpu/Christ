import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ArrowLeft, Heart, Share2, ShieldCheck, Truck, RotateCcw, Plus, Minus, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../types';
import { useCartStore, useUIStore } from '../store';
import { cn } from '../lib/utils';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [activeImage, setActiveImage] = useState(0);
  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-serif font-bold mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-sm font-bold uppercase tracking-widest underline underline-offset-8">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor);
    setCartOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-24">
      <Link to="/shop" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold mb-12 opacity-40 hover:opacity-100 transition-opacity">
        <ArrowLeft className="w-4 h-4" /> Back to Collection
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="flex flex-col gap-4">
          <div className="aspect-[4/5] bg-brand-beige rounded-3xl overflow-hidden relative group">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={product.images[activeImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            
            {/* Image Navigation */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all",
                    activeImage === i ? "bg-brand-black w-8" : "bg-brand-black/20 hover:bg-brand-black/40"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={cn(
                  "aspect-square bg-brand-beige rounded-xl overflow-hidden border-2 transition-all",
                  activeImage === i ? "border-brand-black" : "border-transparent opacity-60 hover:opacity-100"
                )}
              >
                <img src={img} alt={`${product.name} ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">{product.category}</span>
              {product.newArrival && <span className="text-[10px] bg-brand-black text-brand-white px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">New</span>}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold italic">{product.name}</h1>
            <p className="text-2xl font-bold">KSh {product.priceKES.toLocaleString()}</p>
            {product.scripture && (
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-silver bg-brand-black px-4 py-2 rounded-full self-start">
                <Sparkles className="w-4 h-4" /> {product.scripture}
              </div>
            )}
          </div>

          <p className="text-sm opacity-60 leading-relaxed max-w-lg">
            {product.description}
          </p>

          <div className="flex flex-col gap-8">
            {/* Size Selector */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Select Size</span>
                <button className="text-[10px] uppercase tracking-widest font-bold underline underline-offset-4 opacity-40 hover:opacity-100">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "w-14 h-14 flex items-center justify-center rounded-xl text-xs font-bold transition-all border",
                      selectedSize === size
                        ? "bg-brand-black text-brand-white border-brand-black"
                        : "bg-transparent border-brand-black/10 hover:border-brand-black/40"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Select Color</span>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border",
                      selectedColor === color
                        ? "bg-brand-black text-brand-white border-brand-black"
                        : "bg-transparent border-brand-black/10 hover:border-brand-black/40"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-brand-black text-brand-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 hover:bg-brand-black/90 transition-all active:scale-[0.98] shadow-xl"
            >
              <ShoppingBag className="w-5 h-5" /> Add to Bag
            </button>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex-1 border border-brand-black/10 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-brand-black/5 transition-all">
                <Heart className="w-4 h-4" /> Wishlist
              </button>
              <button className="flex-1 border border-brand-black/10 py-4 rounded-2xl font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-brand-black/5 transition-all">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>

          {/* Scarcity */}
          {product.stock <= 5 && (
            <div className="bg-red-50 p-4 rounded-2xl flex items-center gap-3 text-red-600">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-ping" />
              <p className="text-[10px] font-bold uppercase tracking-widest">
                Only {product.stock} units remaining in stock. Order soon.
              </p>
            </div>
          )}

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-brand-black/5">
            <div className="flex flex-col gap-2">
              <Truck className="w-5 h-5 opacity-40" />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Free Shipping</h4>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">On orders over KSh 10,000</p>
            </div>
            <div className="flex flex-col gap-2">
              <RotateCcw className="w-5 h-5 opacity-40" />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">14-Day Returns</h4>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">Hassle-free exchanges</p>
            </div>
            <div className="flex flex-col gap-2">
              <ShieldCheck className="w-5 h-5 opacity-40" />
              <h4 className="text-[10px] font-bold uppercase tracking-widest">Secure Payment</h4>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">M-Pesa & Cards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
