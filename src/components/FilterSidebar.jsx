import React, { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

const FilterSidebar = ({ filters, setFilters, isMobile, onClose }) => {
  const categories = ['All', 'Electronics', 'Fashion', 'Sports', 'Home', 'Beauty', 'Books'];
  const priceRanges = [
    { label: 'All Prices', min: 0, max: Infinity },
    { label: 'Under $25', min: 0, max: 25 },
    { label: '$25 - $50', min: 25, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: Infinity }
  ];

  const handleCategoryChange = (category) => {
    setFilters({ ...filters, category });
  };

  const handlePriceChange = (range) => {
    setFilters({ ...filters, priceRange: range });
  };

  const handleRatingChange = (rating) => {
    setFilters({ ...filters, minRating: rating });
  };

  const clearFilters = () => {
    setFilters({
      category: 'All',
      priceRange: { min: 0, max: Infinity },
      minRating: 0
    });
  };

  const content = (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <SlidersHorizontal className="w-5 h-5 text-mint-600" />
          <h3 className="text-xl font-bold font-poppins text-gray-800">Filters</h3>
        </div>
        {isMobile && (
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Clear Filters */}
      <button
        onClick={clearFilters}
        className="text-sm text-coral-500 hover:text-coral-600 font-medium"
      >
        Clear All Filters
      </button>

      {/* Categories */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={filters.category === category}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4 text-mint-500 focus:ring-mint-400"
              />
              <span className="text-gray-700 group-hover:text-mint-600 transition-colors">
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map((range, index) => (
            <label key={index} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={
                  filters.priceRange.min === range.min &&
                  filters.priceRange.max === range.max
                }
                onChange={() => handlePriceChange(range)}
                className="w-4 h-4 text-mint-500 focus:ring-mint-400"
              />
              <span className="text-gray-700 group-hover:text-mint-600 transition-colors">
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-semibold text-gray-800 mb-3">Minimum Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1, 0].map((rating) => (
            <label key={rating} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === rating}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4 text-mint-500 focus:ring-mint-400"
              />
              <div className="flex items-center space-x-1">
                {rating > 0 ? (
                  <>
                    <span className="text-yellow-400">★</span>
                    <span className="text-gray-700 group-hover:text-mint-600">
                      {rating}+ Stars
                    </span>
                  </>
                ) : (
                  <span className="text-gray-700 group-hover:text-mint-600">All Ratings</span>
                )}
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 bg-black/50 animate-fade-in">
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto animate-slide-in">
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 sticky top-24">
      {content}
    </div>
  );
};

export default FilterSidebar;
