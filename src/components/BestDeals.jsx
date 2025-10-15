import React from 'react';
import { Tag, ArrowRight } from 'lucide-react';
import { bestDeals } from '../data/products';

const BestDeals = () => {
  return (
    <section className="py-12 bg-gradient-to-br from-mint-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Tag className="w-5 h-5 text-mint-600" />
              <span className="text-mint-600 font-semibold uppercase text-sm tracking-wide">
                Save Big
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800">
              💰 Best Deals
            </h2>
            <p className="text-gray-600 mt-2">Maximum savings on premium products</p>
          </div>
        </div>

        {/* Deals Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {bestDeals.slice(0, 2).map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl overflow-hidden hover-lift"
            >
              <div className="grid md:grid-cols-2 gap-6 p-6">
                {/* Image */}
                <div className="relative h-64 md:h-full rounded-xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="w-16 h-16 bg-coral-500 rounded-full flex flex-col items-center justify-center shadow-lg">
                      <span className="text-white text-xs font-bold">SAVE</span>
                      <span className="text-white text-lg font-bold">
                        ${(product.originalPrice - product.price).toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center">
                  <span className="text-sm font-medium text-mint-600 uppercase tracking-wide mb-2">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 font-poppins">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-lg ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline space-x-3">
                      <span className="text-4xl font-bold text-gray-800 font-poppins">
                        ${product.price}
                      </span>
                      <span className="text-xl text-gray-400 line-through">
                        ${product.originalPrice}
                      </span>
                    </div>
                    <span className="text-coral-600 font-semibold text-sm">
                      You save ${(product.originalPrice - product.price).toFixed(2)} (
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF)
                    </span>
                  </div>

                  <button className="w-full py-3 bg-gradient-to-r from-mint-500 to-mint-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                    <span>Grab This Deal</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestDeals;
