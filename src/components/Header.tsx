import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useUIStore, useCartStore } from '../store';
import { cn } from '../lib/utils';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <svg viewBox="0 0 100 100" className="w-10 h-10 fill-brand-black group-hover:scale-110 transition-transform duration-300">
      <path d="M50 5 L55 40 L90 45 L55 50 L50 85 L45 50 L10 45 L45 40 Z" />
      <circle cx="50" cy="45" r="5" fill="white" />
    </svg>
    <span className="text-2xl font-serif font-bold tracking-tighter uppercase">Christ</span>
  </Link>
);

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setCartOpen, setSearchOpen } = useUIStore();
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-white/80 backdrop-blur-md border-b border-brand-black/5">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden p-2 hover:bg-brand-black/5 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
            <Link to="/shop" className="hover:text-brand-black/60 transition-colors">Shop</Link>
            <Link to="/shop?category=new" className="hover:text-brand-black/60 transition-colors">New Arrivals</Link>
            <Link to="/shop?category=sale" className="hover:text-brand-black/60 transition-colors">Sale</Link>
          </nav>
        </div>

        <Logo />

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSearchOpen(true)}
            className="p-2 hover:bg-brand-black/5 rounded-full transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button className="hidden sm:block p-2 hover:bg-brand-black/5 rounded-full transition-colors">
            <User className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setCartOpen(true)}
            className="p-2 hover:bg-brand-black/5 rounded-full transition-colors relative"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-black text-brand-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-brand-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-brand-white z-50 p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <Logo />
                <button onClick={() => setIsMenuOpen(false)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex flex-col gap-8 text-xl font-serif italic">
                <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop All</Link>
                <Link to="/shop?category=new" onClick={() => setIsMenuOpen(false)}>New Arrivals</Link>
                <Link to="/shop?category=hoodies" onClick={() => setIsMenuOpen(false)}>Hoodies</Link>
                <Link to="/shop?category=t-shirts" onClick={() => setIsMenuOpen(false)}>T-Shirts</Link>
                <Link to="/shop?category=sale" onClick={() => setIsMenuOpen(false)}>Sale</Link>
              </nav>
              <div className="mt-auto pt-8 border-t border-brand-black/5">
                <Link to="/concierge/personal-styling" className="text-sm uppercase tracking-widest opacity-60">Personal Styling</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
