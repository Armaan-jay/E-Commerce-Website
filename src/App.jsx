import React from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySlider from './components/CategorySlider';
import FlashSales from './components/FlashSales';
import TrendingProducts from './components/TrendingProducts';
import ProductGrid from './components/ProductGrid';
import BestDeals from './components/BestDeals';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import ShoppingCart from './components/ShoppingCart';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        {/* Navigation */}
        <Navbar />

        {/* Shopping Cart Sidebar */}
        <ShoppingCart />

        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <Hero />

          {/* Category Slider */}
          <CategorySlider />

          {/* Flash Sales */}
          <FlashSales />

          {/* Trending Products */}
          <TrendingProducts />

          {/* Best Deals */}
          <BestDeals />

          {/* Product Grid with Filters */}
          <ProductGrid />

          {/* Newsletter */}
          <Newsletter />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;
