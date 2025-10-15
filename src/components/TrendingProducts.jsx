import React from 'react';
import { TrendingUp } from 'lucide-react';
import ProductCard from './ProductCard';
import { trendingProducts } from '../data/products';

const TrendingProducts = () => {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-lavender-100 rounded-full mb-4">
            <TrendingUp className="w-5 h-5 text-lavender-600" />
            <span className="text-lavender-700 font-semibold">What's Hot</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800 mb-4">
            🔥 Trending Products
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the most popular items loved by our customers
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
