import React, { useState, useEffect } from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { flashSaleProducts } from '../data/products';

const FlashSales = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
            }
          }
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 bg-gradient-to-br from-coral-50 to-lavender-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-coral-500 rounded-full animate-pulse"></div>
              <span className="text-coral-600 font-semibold uppercase text-sm tracking-wide">
                Limited Time Offer
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800">
              ⚡ Flash Sales
            </h2>
            <p className="text-gray-600 mt-2">Hurry up! Deals ending soon</p>
          </div>

          {/* Countdown Timer */}
          <div className="mt-4 md:mt-0">
            <div className="flex items-center space-x-2 glass px-6 py-4 rounded-2xl">
              <Clock className="w-5 h-5 text-coral-500" />
              <span className="text-sm text-gray-600 mr-2">Ends in:</span>
              <div className="flex space-x-2">
                <div className="text-center">
                  <div className="bg-coral-500 text-white px-3 py-2 rounded-lg font-bold text-xl min-w-[50px]">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Hours</div>
                </div>
                <div className="text-2xl font-bold text-coral-500 self-center">:</div>
                <div className="text-center">
                  <div className="bg-coral-500 text-white px-3 py-2 rounded-lg font-bold text-xl min-w-[50px]">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Mins</div>
                </div>
                <div className="text-2xl font-bold text-coral-500 self-center">:</div>
                <div className="text-center">
                  <div className="bg-coral-500 text-white px-3 py-2 rounded-lg font-bold text-xl min-w-[50px]">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-xs text-gray-600 mt-1">Secs</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {flashSaleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-coral-500 to-coral-600 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
            <span>View All Flash Sales</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FlashSales;
