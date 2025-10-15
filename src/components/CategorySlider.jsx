import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Laptop, Shirt, Dumbbell, Home, Sparkles, BookOpen } from 'lucide-react';
import { categories } from '../data/products';

const iconMap = {
  Laptop,
  Shirt,
  Dumbbell,
  Home,
  Sparkles,
  BookOpen
};

const CategorySlider = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-gray-800">
              Shop by Category
            </h2>
            <p className="text-gray-600 mt-2">Explore our wide range of products</p>
          </div>

          {/* Navigation Buttons - Desktop */}
          <div className="hidden md:flex space-x-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 glass rounded-full hover:bg-mint-100 transition-all hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 glass rounded-full hover:bg-mint-100 transition-all hover:scale-110"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        {/* Categories Slider */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            return (
              <div
                key={category.id}
                className="flex-shrink-0 w-64 group cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden hover-lift">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                        {Icon && <Icon className="w-6 h-6 text-white" />}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white font-poppins">
                          {category.name}
                        </h3>
                        <p className="text-white/80 text-sm">{category.count} items</p>
                      </div>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-mint-500/80 to-lavender-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="px-6 py-3 bg-white text-gray-800 rounded-full font-semibold transform scale-90 group-hover:scale-100 transition-transform">
                      Browse Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Navigation Dots */}
        <div className="flex md:hidden justify-center space-x-2 mt-6">
          {categories.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-gray-300 hover:bg-mint-500 transition-colors cursor-pointer"
            ></div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default CategorySlider;
