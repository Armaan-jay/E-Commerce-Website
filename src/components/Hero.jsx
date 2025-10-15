import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-mint-50 via-lavender-50 to-coral-50 opacity-60"></div>
      
      {/* Animated Circles */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-mint-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-slow"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-lavender-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-slow animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-coral-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-bounce-slow animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm">
              <Sparkles className="w-4 h-4 text-mint-500" />
              <span className="text-sm font-medium text-gray-700">New Collection 2024</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-poppins leading-tight">
              Discover Your
              <span className="block bg-gradient-to-r from-mint-500 via-lavender-500 to-coral-500 bg-clip-text text-transparent">
                Perfect Style
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg">
              Explore our curated collection of premium products. From electronics to fashion, find everything you need in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-mint-500 to-mint-600 text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button className="px-8 py-4 glass border-2 border-gray-200 text-gray-700 rounded-full font-semibold hover:border-mint-400 hover:bg-mint-50 transition-all duration-300">
                View Collections
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-8 pt-8">
              <div>
                <div className="text-3xl font-bold font-poppins text-gray-800">10K+</div>
                <div className="text-sm text-gray-600">Products</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold font-poppins text-gray-800">50K+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div>
                <div className="text-3xl font-bold font-poppins text-gray-800">4.9</div>
                <div className="text-sm text-gray-600">Rating</div>
              </div>
            </div>
          </div>

          {/* Right Content - Featured Product Banner */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl hover-lift">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=1000&fit=crop"
                alt="Featured Products"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Floating Badge */}
              <div className="absolute top-6 right-6 px-6 py-3 glass rounded-full">
                <span className="text-white font-semibold">Up to 50% OFF</span>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-2 font-poppins">
                  Summer Collection
                </h3>
                <p className="text-white/90 mb-4">
                  Trending styles for the season
                </p>
                <button className="px-6 py-2 bg-white text-gray-800 rounded-full font-semibold hover:bg-mint-500 hover:text-white transition-all">
                  Explore Now
                </button>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 w-24 h-24 glass rounded-2xl p-4 shadow-lg animate-bounce-slow">
              <div className="text-2xl">🎉</div>
              <div className="text-xs font-semibold mt-1">Free Shipping</div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-24 h-24 glass rounded-2xl p-4 shadow-lg animate-bounce-slow animation-delay-2000">
              <div className="text-2xl">⚡</div>
              <div className="text-xs font-semibold mt-1">Fast Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
