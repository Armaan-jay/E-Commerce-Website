import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartCount, toggleCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-lg py-3'
          : 'bg-white/80 backdrop-blur-md py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-mint-400 to-lavender-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl font-poppins">S</span>
            </div>
            <span className="text-2xl font-bold font-poppins bg-gradient-to-r from-mint-600 to-lavender-600 bg-clip-text text-transparent">
              ShopHub
            </span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-full glass border border-gray-200 focus:outline-none focus:ring-2 focus:ring-mint-400 focus:border-transparent transition-all"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Right Icons - Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Heart className="w-6 h-6 text-gray-700" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-coral-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <button
              onClick={toggleCart}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-mint-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                  {getCartCount()}
                </span>
              )}
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-full glass border border-gray-200 focus:outline-none focus:ring-2 focus:ring-mint-400"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 animate-slide-in">
            <button
              onClick={toggleCart}
              className="w-full flex items-center justify-between px-4 py-3 glass rounded-lg hover:bg-mint-50 transition-colors"
            >
              <span className="flex items-center space-x-3">
                <ShoppingCart className="w-5 h-5 text-gray-700" />
                <span className="font-medium">Cart</span>
              </span>
              {getCartCount() > 0 && (
                <span className="bg-mint-500 text-white px-2 py-1 rounded-full text-xs">
                  {getCartCount()}
                </span>
              )}
            </button>

            <button className="w-full flex items-center space-x-3 px-4 py-3 glass rounded-lg hover:bg-mint-50 transition-colors">
              <Heart className="w-5 h-5 text-gray-700" />
              <span className="font-medium">Wishlist</span>
            </button>

            <button className="w-full flex items-center space-x-3 px-4 py-3 glass rounded-lg hover:bg-mint-50 transition-colors">
              <User className="w-5 h-5 text-gray-700" />
              <span className="font-medium">Profile</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
