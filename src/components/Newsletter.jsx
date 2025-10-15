import React, { useState } from 'react';
import { Mail, Send, CheckCircle } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-mint-500 via-lavender-500 to-coral-500"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mb-6">
          <Mail className="w-10 h-10 text-white" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-poppins">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Get exclusive deals, new arrivals, and special offers delivered straight to your inbox!
        </p>

        {/* Subscription Form */}
        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full px-6 py-4 rounded-full glass border-2 border-white/30 focus:outline-none focus:border-white text-gray-800 placeholder-gray-500"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-4 bg-white text-gray-800 rounded-full font-semibold hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 whitespace-nowrap"
              >
                <span>Subscribe Now</span>
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        ) : (
          <div className="max-w-xl mx-auto glass rounded-2xl p-6 animate-fade-in">
            <div className="flex items-center justify-center space-x-3 text-white">
              <CheckCircle className="w-8 h-8" />
              <span className="text-xl font-semibold">
                Thank you for subscribing! 🎉
              </span>
            </div>
          </div>
        )}

        {/* Benefits */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
          <div className="glass rounded-xl p-6 backdrop-blur-md">
            <div className="text-3xl mb-2">🎁</div>
            <h3 className="text-white font-semibold mb-1">Exclusive Deals</h3>
            <p className="text-white/80 text-sm">Get access to subscriber-only offers</p>
          </div>
          <div className="glass rounded-xl p-6 backdrop-blur-md">
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="text-white font-semibold mb-1">Early Access</h3>
            <p className="text-white/80 text-sm">Be the first to know about new products</p>
          </div>
          <div className="glass rounded-xl p-6 backdrop-blur-md">
            <div className="text-3xl mb-2">💝</div>
            <h3 className="text-white font-semibold mb-1">Special Gifts</h3>
            <p className="text-white/80 text-sm">Receive birthday surprises and rewards</p>
          </div>
        </div>

        {/* Privacy Note */}
        <p className="text-white/70 text-sm mt-8">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
