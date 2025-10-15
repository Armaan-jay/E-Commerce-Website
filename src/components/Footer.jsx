import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-mint-400 to-lavender-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl font-poppins">S</span>
              </div>
              <span className="text-2xl font-bold font-poppins text-white">
                ShopHub
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Your one-stop destination for premium products. Quality, style, and affordability combined.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-mint-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-lavender-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-coral-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-poppins">Quick Links</h3>
            <ul className="space-y-2">
              {['About Us', 'Shop', 'Categories', 'Deals', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-mint-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-poppins">Customer Support</h3>
            <ul className="space-y-2">
              {[
                'Help Center',
                'Track Order',
                'Returns & Refunds',
                'Shipping Info',
                'Size Guide',
                'FAQs'
              ].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-mint-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4 font-poppins">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-mint-400 flex-shrink-0 mt-1" />
                <span>123 Shopping Street, New York, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-mint-400 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-mint-400 flex-shrink-0" />
                <span>support@shophub.com</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm text-gray-400 mb-2">We accept:</p>
              <div className="flex space-x-2">
                <div className="px-3 py-2 bg-gray-800 rounded text-xs font-semibold">VISA</div>
                <div className="px-3 py-2 bg-gray-800 rounded text-xs font-semibold">MC</div>
                <div className="px-3 py-2 bg-gray-800 rounded text-xs font-semibold">AMEX</div>
                <div className="px-3 py-2 bg-gray-800 rounded text-xs font-semibold">PayPal</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} ShopHub. All rights reserved.
            </p>
            <div className="flex items-center space-x-1 text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-coral-500 fill-current" />
              <span>for shoppers worldwide</span>
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-mint-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-mint-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-mint-400 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
