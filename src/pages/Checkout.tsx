import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, ShoppingBag, Truck, CreditCard, Sparkles } from 'lucide-react';
import { useCartStore } from '../store';
import confetti from 'canvas-confetti';

export const CheckoutShipping = () => {
  const navigate = useNavigate();
  const { items, total } = useCartStore();

  if (items.length === 0) {
    navigate('/shop');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/checkout/payment');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="flex flex-col gap-10">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold opacity-40">
            <span className="text-brand-black opacity-100">01 Shipping</span>
            <ArrowRight className="w-3 h-3" />
            <span>02 Payment</span>
            <ArrowRight className="w-3 h-3" />
            <span>03 Confirmation</span>
          </div>

          <h1 className="text-4xl font-serif font-bold italic">Shipping Information</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">First Name</label>
                <input required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Last Name</label>
                <input required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email Address</label>
              <input type="email" required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Phone Number (M-Pesa)</label>
              <input required placeholder="0712 345 678" className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Delivery Address</label>
              <input required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">City</label>
                <input required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">County</label>
                <input required className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
              </div>
            </div>

            <button type="submit" className="w-full bg-brand-black text-brand-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs mt-4 hover:bg-brand-black/90 transition-all active:scale-[0.98] flex items-center justify-center gap-3">
              Continue to Payment <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-brand-beige/30 p-8 rounded-3xl h-fit flex flex-col gap-8">
          <h2 className="text-xl font-serif font-bold italic">Order Summary</h2>
          <div className="flex flex-col gap-6">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                <div className="w-16 h-20 bg-brand-white rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <h3 className="text-xs font-bold uppercase tracking-widest">{item.name}</h3>
                  <p className="text-[10px] opacity-40 uppercase tracking-widest mt-1">{item.selectedSize} / {item.selectedColor} x {item.quantity}</p>
                  <p className="text-xs font-bold mt-1">KSh {(item.priceKES * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-brand-black/5 flex flex-col gap-4">
            <div className="flex justify-between text-sm">
              <span className="opacity-40 uppercase tracking-widest font-bold text-[10px]">Subtotal</span>
              <span className="font-bold">KSh {total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="opacity-40 uppercase tracking-widest font-bold text-[10px]">Shipping</span>
              <span className="font-bold">KSh 500</span>
            </div>
            <div className="flex justify-between text-lg font-serif font-bold italic pt-4 border-t border-brand-black/5">
              <span>Total</span>
              <span>KSh {(total + 500).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CheckoutPayment = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, total, clearCart } = useCartStore();

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsProcessing(false);
    clearCart();
    navigate('/checkout/success');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold opacity-40">
          <Link to="/checkout/shipping" className="hover:opacity-100 transition-opacity">01 Shipping</Link>
          <ArrowRight className="w-3 h-3" />
          <span className="text-brand-black opacity-100">02 Payment</span>
          <ArrowRight className="w-3 h-3" />
          <span>03 Confirmation</span>
        </div>

        <h1 className="text-4xl font-serif font-bold italic">Payment Details</h1>

        <div className="bg-brand-black text-brand-white p-8 rounded-3xl flex flex-col gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="flex justify-between items-start relative z-10">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Total Amount</span>
              <span className="text-2xl font-serif font-bold italic">KSh {(total + 500).toLocaleString()}</span>
            </div>
            <CreditCard className="w-8 h-8 opacity-20" />
          </div>
          
          <div className="flex flex-col gap-6 relative z-10">
            <div className="flex items-center gap-4 p-4 bg-brand-white/5 rounded-2xl border border-brand-white/10">
              <div className="w-10 h-10 bg-brand-white text-brand-black rounded-full flex items-center justify-center font-bold text-xs">M</div>
              <div className="flex-1">
                <h4 className="text-xs font-bold uppercase tracking-widest">M-Pesa Express</h4>
                <p className="text-[10px] opacity-40 uppercase tracking-widest">Pay via your mobile phone</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-brand-silver" />
            </div>
          </div>
        </div>

        <form onSubmit={handlePayment} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Card Number</label>
            <input required placeholder="0000 0000 0000 0000" className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Expiry Date</label>
              <input required placeholder="MM/YY" className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">CVV</label>
              <input required placeholder="123" className="bg-brand-beige/50 border-none rounded-xl px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-brand-black/20" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isProcessing}
            className="w-full bg-brand-black text-brand-white py-6 rounded-2xl font-bold uppercase tracking-[0.3em] text-xs mt-4 hover:bg-brand-black/90 transition-all active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> Processing...
              </>
            ) : (
              <>
                Complete Order <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export const CheckoutSuccess = () => {
  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center gap-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12, stiffness: 200 }}
        className="w-24 h-24 bg-brand-black text-brand-white rounded-full flex items-center justify-center"
      >
        <CheckCircle2 className="w-12 h-12" />
      </motion.div>
      
      <div className="flex flex-col gap-4">
        <h1 className="text-5xl font-serif font-bold italic">Thank You for Supporting Christian Fashion</h1>
        <p className="text-sm opacity-60 uppercase tracking-widest max-w-md mx-auto leading-relaxed">
          Your order has been received and is being prepared with care. You will receive a confirmation email shortly.
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-xs">
        <Link to="/shop" className="w-full bg-brand-black text-brand-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-black/90 transition-all">
          Continue Shopping
        </Link>
        <Link to="/" className="w-full border border-brand-black/10 py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-xs hover:bg-brand-black/5 transition-all">
          Back to Home
        </Link>
      </div>

      <div className="mt-12 p-8 bg-brand-beige rounded-3xl flex items-center gap-6 max-w-lg">
        <div className="w-12 h-12 bg-brand-black rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-6 h-6 text-brand-silver" />
        </div>
        <div className="text-left">
          <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Join the Community</h4>
          <p className="text-[10px] opacity-60 uppercase tracking-widest leading-relaxed">Share your look on Instagram with #ChristClothing for a chance to be featured.</p>
        </div>
      </div>
    </div>
  );
};
