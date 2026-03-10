import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, ArrowRight } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-brand-white pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="flex flex-col gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <svg viewBox="0 0 100 100" className="w-12 h-12 fill-brand-white group-hover:scale-110 transition-transform duration-300">
                <path d="M50 5 L55 40 L90 45 L55 50 L50 85 L45 50 L10 45 L45 40 Z" />
                <circle cx="50" cy="45" r="5" fill="black" />
              </svg>
              <span className="text-3xl font-serif font-bold tracking-tighter uppercase">Christ</span>
            </Link>
            <p className="text-sm opacity-60 leading-relaxed max-w-xs">
              Luxury Christian fashion for the modern believer. Express your faith through high-end streetwear and modest apparel.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 bg-brand-white/10 rounded-full hover:bg-brand-white/20 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-brand-white/10 rounded-full hover:bg-brand-white/20 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-brand-white/10 rounded-full hover:bg-brand-white/20 transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Shop</h4>
            <nav className="flex flex-col gap-4 text-sm font-medium">
              <Link to="/shop" className="hover:opacity-60 transition-opacity">All Collections</Link>
              <Link to="/shop?category=new" className="hover:opacity-60 transition-opacity">New Arrivals</Link>
              <Link to="/shop?category=hoodies" className="hover:opacity-60 transition-opacity">Hoodies</Link>
              <Link to="/shop?category=t-shirts" className="hover:opacity-60 transition-opacity">T-Shirts</Link>
              <Link to="/shop?category=sale" className="hover:opacity-60 transition-opacity">Sale</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Concierge</h4>
            <nav className="flex flex-col gap-4 text-sm font-medium">
              <Link to="/concierge/shipping-policy" className="hover:opacity-60 transition-opacity">Shipping Policy</Link>
              <Link to="/concierge/returns-exchanges" className="hover:opacity-60 transition-opacity">Returns & Exchanges</Link>
              <Link to="/concierge/personal-styling" className="hover:opacity-60 transition-opacity">Personal Styling</Link>
              <Link to="/concierge/care-guide" className="hover:opacity-60 transition-opacity">Care Guide</Link>
            </nav>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">Newsletter</h4>
            <p className="text-sm opacity-60">Join our community for exclusive drops and faith-inspired content.</p>
            <form className="flex flex-col gap-4">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-brand-white/5 border-b border-brand-white/20 py-3 px-1 text-sm outline-none focus:border-brand-white transition-colors"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:opacity-60 transition-opacity">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-brand-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest opacity-40">© 2026 Christ Clothing. All Rights Reserved.</p>
          <div className="flex items-center gap-8 text-[10px] uppercase tracking-widest opacity-40">
            <Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link to="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
