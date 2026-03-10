import React from 'react';
import { motion } from 'motion/react';
import { Truck, RotateCcw, Sparkles, Heart, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

const ConciergeLayout = ({ title, subtitle, children }: { title: string, subtitle: string, children: React.ReactNode }) => (
  <div className="container mx-auto px-4 py-24 max-w-4xl">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-12"
    >
      <div className="flex flex-col gap-4 text-center">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">Concierge</span>
        <h1 className="text-5xl md:text-6xl font-serif font-bold italic">{title}</h1>
        <p className="text-sm opacity-60 uppercase tracking-widest">{subtitle}</p>
      </div>
      <div className="bg-brand-beige/30 p-8 md:p-12 rounded-[3rem] border border-brand-black/5">
        {children}
      </div>
    </motion.div>
  </div>
);

export const ShippingPolicy = () => (
  <ConciergeLayout title="Shipping Policy" subtitle="Delivery across Kenya & Beyond">
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <Truck className="w-8 h-8 opacity-20" />
          <h3 className="text-lg font-serif font-bold italic">Delivery in Kenya</h3>
          <p className="text-sm opacity-60 leading-relaxed">
            We offer swift delivery across all counties in Kenya. Orders within Nairobi are typically delivered within 24 hours. Outside Nairobi, delivery takes 2-3 business days.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <ShieldCheck className="w-8 h-8 opacity-20" />
          <h3 className="text-lg font-serif font-bold italic">Shipping Costs</h3>
          <p className="text-sm opacity-60 leading-relaxed">
            Nairobi: KSh 300<br />
            Rest of Kenya: KSh 500<br />
            Free shipping on all orders over KSh 10,000.
          </p>
        </div>
      </div>
      <div className="pt-10 border-t border-brand-black/5">
        <h3 className="text-lg font-serif font-bold italic mb-4">Order Tracking</h3>
        <p className="text-sm opacity-60 leading-relaxed">
          Once your order is dispatched, you will receive a tracking number via SMS and Email. You can track your package through our logistics partners.
        </p>
      </div>
    </div>
  </ConciergeLayout>
);

export const ReturnsExchanges = () => (
  <ConciergeLayout title="Returns & Exchanges" subtitle="Our commitment to your satisfaction">
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <RotateCcw className="w-8 h-8 opacity-20" />
        <h3 className="text-lg font-serif font-bold italic">14-Day Return Policy</h3>
        <p className="text-sm opacity-60 leading-relaxed">
          If you are not completely satisfied with your purchase, you can return or exchange the item within 14 days of delivery. The item must be unworn, unwashed, and in its original packaging with all tags attached.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-brand-black/5">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-serif font-bold italic">Exchange Process</h3>
          <p className="text-sm opacity-60 leading-relaxed">
            To initiate an exchange, please contact our concierge team. We will arrange for a pickup and deliver the new size or item once the original is received.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-serif font-bold italic">Refunds</h3>
          <p className="text-sm opacity-60 leading-relaxed">
            Refunds are processed within 5-7 business days after the returned item is inspected. Refunds will be issued to the original payment method.
          </p>
        </div>
      </div>
    </div>
  </ConciergeLayout>
);

export const PersonalStyling = () => (
  <ConciergeLayout title="Personal Styling" subtitle="Faith-inspired fashion guidance">
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-6 items-center text-center max-w-2xl mx-auto">
        <Sparkles className="w-12 h-12 text-brand-silver" />
        <h3 className="text-2xl font-serif font-bold italic">Elevate Your Faith Expression</h3>
        <p className="text-sm opacity-60 leading-relaxed">
          Our Personal Styling service is designed to help you combine our luxury pieces into outfits that reflect your faith and personal style. Whether it's for Sunday service, a worship event, or daily streetwear, we're here to guide you.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-10 border-t border-brand-black/5">
        <div className="bg-brand-white p-8 rounded-3xl flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-widest">AI Stylist</h4>
          <p className="text-xs opacity-60 leading-relaxed">
            Available 24/7 at the bottom right of your screen. Ask for outfit ideas, sizing help, or modest fashion tips.
          </p>
        </div>
        <div className="bg-brand-white p-8 rounded-3xl flex flex-col gap-4">
          <h4 className="text-xs font-bold uppercase tracking-widest">Outfit Inspiration</h4>
          <p className="text-xs opacity-60 leading-relaxed">
            Follow our Instagram @ChristClothing for weekly lookbooks and community-inspired outfits.
          </p>
        </div>
      </div>
    </div>
  </ConciergeLayout>
);

export const CareGuide = () => (
  <ConciergeLayout title="Care Guide" subtitle="Preserving your premium garments">
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-serif font-bold italic">Washing Instructions</h3>
          <ul className="flex flex-col gap-4">
            {[
              "Wash inside out to protect prints and embroidery",
              "Use cold water and mild detergent",
              "Avoid bleach or harsh chemicals",
              "Wash with similar colors"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest opacity-60">
                <div className="w-1 h-1 bg-brand-black rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="text-lg font-serif font-bold italic">Drying & Ironing</h3>
          <ul className="flex flex-col gap-4">
            {[
              "Air dry flat whenever possible",
              "Tumble dry on low heat if necessary",
              "Iron inside out on low heat",
              "Do not iron directly over prints or embroidery"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest opacity-60">
                <div className="w-1 h-1 bg-brand-black rounded-full" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="pt-10 border-t border-brand-black/5 flex items-center gap-6">
        <Heart className="w-8 h-8 opacity-20" />
        <p className="text-sm opacity-60 leading-relaxed italic">
          Proper care ensures your Christ garments remain a testament to quality and faith for years to come.
        </p>
      </div>
    </div>
  </ConciergeLayout>
);

export const PrivacyPolicy = () => (
  <ConciergeLayout title="Privacy Policy" subtitle="Your data security is our priority">
    <div className="flex flex-col gap-8 text-sm opacity-60 leading-relaxed">
      <p>At Christ Clothing, we are committed to protecting your privacy. This policy outlines how we collect, use, and safeguard your personal information when you visit our site or make a purchase.</p>
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-serif font-bold italic text-brand-black opacity-100">Information Collection</h3>
        <p>We collect information such as your name, email address, shipping address, and payment details when you place an order. We also collect browsing data to improve your experience.</p>
      </section>
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-serif font-bold italic text-brand-black opacity-100">Data Usage</h3>
        <p>Your data is used solely for processing orders, communicating with you about your purchase, and sending occasional marketing updates if you've opted in.</p>
      </section>
    </div>
  </ConciergeLayout>
);

export const TermsOfService = () => (
  <ConciergeLayout title="Terms of Service" subtitle="Guidelines for our community">
    <div className="flex flex-col gap-8 text-sm opacity-60 leading-relaxed">
      <p>By using our website, you agree to comply with and be bound by the following terms and conditions of use.</p>
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-serif font-bold italic text-brand-black opacity-100">Product Availability</h3>
        <p>All products are subject to availability. We reserve the right to limit the quantity of products we supply or to discontinue any product at any time.</p>
      </section>
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-serif font-bold italic text-brand-black opacity-100">Intellectual Property</h3>
        <p>All content on this site, including designs, text, and graphics, is the property of Christ Clothing and is protected by copyright laws.</p>
      </section>
    </div>
  </ConciergeLayout>
);
