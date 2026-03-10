import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AIStylist } from './components/AIStylist';
import { SearchOverlay } from './components/SearchOverlay';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { CheckoutShipping, CheckoutPayment, CheckoutSuccess } from './pages/Checkout';
import { ShippingPolicy, ReturnsExchanges, PersonalStyling, CareGuide, PrivacyPolicy, TermsOfService } from './pages/Concierge';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<ProductDetail />} />
            <Route path="/checkout/shipping" element={<CheckoutShipping />} />
            <Route path="/checkout/payment" element={<CheckoutPayment />} />
            <Route path="/checkout/success" element={<CheckoutSuccess />} />
            <Route path="/concierge/shipping-policy" element={<ShippingPolicy />} />
            <Route path="/concierge/returns-exchanges" element={<ReturnsExchanges />} />
            <Route path="/concierge/personal-styling" element={<PersonalStyling />} />
            <Route path="/concierge/care-guide" element={<CareGuide />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <AIStylist />
      </div>
    </Router>
  );
}

