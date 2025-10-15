import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import ProductCard from './ProductCard';
import FilterSidebar from './FilterSidebar';
import { products } from '../data/products';

const ProductGrid = () => {
  const [filters, setFilters] = useState({
    category: 'All',
    priceRange: { min: 0, max: Infinity },
    minRating: 0
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    const categoryMatch = filters.category === 'All' || product.category === filters.category;
    const priceMatch = product.price >= filters.priceRange.min && product.price <= filters.priceRange.max;
    const ratingMatch = product.rating >= filters.minRating;
    return categoryMatch && priceMatch && ratingMatch;
  });

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800">
              All Products
            </h2>
            <p className="text-gray-600 mt-2">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="lg:hidden flex items-center space-x-2 px-4 py-2 glass rounded-lg hover:bg-mint-50"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span className="font-medium">Filters</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Desktop */}
          <div className="hidden lg:block">
            <FilterSidebar filters={filters} setFilters={setFilters} />
          </div>

          {/* Mobile Filters */}
          {showMobileFilters && (
            <FilterSidebar
              filters={filters}
              setFilters={setFilters}
              isMobile={true}
              onClose={() => setShowMobileFilters(false)}
            />
          )}

          {/* Product Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
