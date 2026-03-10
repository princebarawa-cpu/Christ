import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore, useUIStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

export const CartDrawer = () => {
  const { isCartOpen, setCartOpen } = useUIStore();
  const { items, removeItem, updateQuantity, total } = useCartStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setCartOpen(false);
    navigate('/checkout/shipping');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-brand-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-brand-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-brand-black/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" />
                <h2 className="text-lg font-serif font-bold uppercase tracking-widest">Your Bag</h2>
                <span className="text-xs bg-brand-black/5 px-2 py-1 rounded-full font-medium">
                  {items.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-brand-black/5 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-20 h-20 bg-brand-beige rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 opacity-20" />
                  </div>
                  <p className="text-sm font-medium uppercase tracking-widest opacity-40">Your bag is empty</p>
                  <button 
                    onClick={() => { setCartOpen(false); navigate('/shop'); }}
                    className="text-xs font-bold uppercase tracking-widest underline underline-offset-8"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="flex gap-4">
                    <div className="w-24 h-32 bg-brand-beige rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xs font-bold uppercase tracking-widest">{item.name}</h3>
                          <button onClick={() => removeItem(item.id, item.selectedSize, item.selectedColor)} className="p-1 hover:text-red-600 transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">
                          {item.selectedSize} / {item.selectedColor}
                        </p>
                      </div>
                      <div className="flex justify-between items-end">
                        <div className="flex items-center border border-brand-black/10 rounded-lg overflow-hidden">
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                            className="p-1.5 hover:bg-brand-black/5 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                            className="p-1.5 hover:bg-brand-black/5 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-sm font-bold">KSh {(item.priceKES * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-brand-black/5 bg-brand-beige/30">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-sm font-medium uppercase tracking-widest opacity-60">Subtotal</span>
                  <span className="text-xl font-serif font-bold italic">KSh {total.toLocaleString()}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-brand-black text-brand-white py-4 rounded-xl font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-2 hover:bg-brand-black/90 transition-all active:scale-[0.98]"
                >
                  Checkout <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] text-center mt-4 opacity-40 uppercase tracking-widest">
                  Shipping and taxes calculated at checkout
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
