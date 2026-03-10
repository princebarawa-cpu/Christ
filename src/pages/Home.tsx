import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../types';

export const Home = () => {
  const newArrivals = PRODUCTS.filter(p => p.newArrival).slice(0, 3);
  const bestSellers = PRODUCTS.filter(p => p.bestSeller).slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-brand-black">
        {/* Grain Texture Overlay */}
        <div className="absolute inset-0 z-[5] opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1920" 
            alt="Walk in Grace" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="container mx-auto px-4 relative z-10 text-center text-brand-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col items-center gap-6"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold opacity-60">Faith Inspired Fashion</span>
            <h1 className="text-6xl md:text-8xl lg:text-[11rem] font-serif font-bold tracking-tighter leading-[0.8] drop-shadow-2xl">
              WALK IN <br /> <span className="italic text-brand-silver">GRACE</span>
            </h1>
            <div className="flex flex-col items-center gap-2 mt-6">
              <p className="text-sm md:text-base opacity-80 max-w-lg mx-auto font-medium uppercase tracking-[0.5em] leading-relaxed">
                "For by grace you have been saved"
              </p>
              <span className="opacity-40 text-[10px] font-bold tracking-[0.3em] uppercase">— Ephesians 2:8</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link 
                to="/shop" 
                className="bg-brand-white text-brand-black px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-silver transition-all active:scale-95"
              >
                Shop Collection
              </Link>
              <Link 
                to="/shop?category=new" 
                className="bg-transparent border border-brand-white/20 backdrop-blur-md text-brand-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-white/10 transition-all active:scale-95"
              >
                New Arrivals
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        >
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
          <div className="w-px h-12 bg-brand-white/40" />
        </motion.div>
      </section>

      {/* New Arrivals */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">The Latest</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold italic">New Arrivals</h2>
          </div>
          <Link to="/shop?category=new" className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Story / AI Stylist Promo */}
      <section className="py-24 bg-brand-beige">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1000" 
                alt="Styling" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/20" />
            </div>
            <div className="flex flex-col gap-8">
              <div className="w-16 h-16 bg-brand-black rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-brand-silver" />
              </div>
              <h2 className="text-5xl md:text-6xl font-serif font-bold italic leading-tight">
                Your Personal <br /> Faith Stylist
              </h2>
              <p className="text-lg opacity-60 leading-relaxed">
                Not sure what to wear for Sunday service or a special event? Our AI Stylist is here to help you combine our premium pieces into modest, stylish outfits that reflect your values.
              </p>
              <ul className="flex flex-col gap-4">
                {[
                  "Personalized outfit recommendations",
                  "Modest fashion styling tips",
                  "Scripture-based fashion advice",
                  "Sizing and fabric expertise"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-medium uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-brand-black rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link 
                to="/concierge/personal-styling" 
                className="bg-brand-black text-brand-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs self-start hover:bg-brand-black/90 transition-all active:scale-95 flex items-center gap-3"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Most Loved</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold italic">Best Sellers</h2>
          </div>
          <Link to="/shop" className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 group">
            View All <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {bestSellers.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 border-t border-brand-black/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-brand-beige rounded-full flex items-center justify-center">
                <Truck className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-widest">Fast Delivery</h4>
              <p className="text-xs opacity-40 uppercase tracking-widest leading-relaxed">Swift shipping across Kenya within 2-3 business days.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-brand-beige rounded-full flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-widest">Premium Quality</h4>
              <p className="text-xs opacity-40 uppercase tracking-widest leading-relaxed">High-grade fabrics and meticulous craftsmanship in every piece.</p>
            </div>
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-brand-beige rounded-full flex items-center justify-center">
                <RotateCcw className="w-6 h-6" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-widest">Easy Returns</h4>
              <p className="text-xs opacity-40 uppercase tracking-widest leading-relaxed">Hassle-free 14-day return and exchange policy.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
