export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 234,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    badge: "Best Seller",
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.8,
    reviews: 567,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    badge: "Trending",
    inStock: true
  },
  {
    id: 3,
    name: "Minimalist Backpack",
    price: 49.99,
    originalPrice: 79.99,
    rating: 4.3,
    reviews: 189,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    badge: "New",
    inStock: true
  },
  {
    id: 4,
    name: "Leather Wallet",
    price: 34.99,
    originalPrice: 54.99,
    rating: 4.6,
    reviews: 423,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop",
    badge: "Sale",
    inStock: true
  },
  {
    id: 5,
    name: "Running Shoes",
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviews: 891,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    badge: "Best Seller",
    inStock: true
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.4,
    reviews: 312,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop",
    badge: "Flash Sale",
    inStock: true
  },
  {
    id: 7,
    name: "Coffee Maker Deluxe",
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.9,
    reviews: 678,
    category: "Home",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop",
    badge: "Top Rated",
    inStock: true
  },
  {
    id: 8,
    name: "Desk Lamp Modern",
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.2,
    reviews: 156,
    category: "Home",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
    badge: "New",
    inStock: true
  },
  {
    id: 9,
    name: "Bluetooth Speaker",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.5,
    reviews: 445,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    badge: "Sale",
    inStock: true
  },
  {
    id: 10,
    name: "Sunglasses Classic",
    price: 24.99,
    originalPrice: 44.99,
    rating: 4.1,
    reviews: 267,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
    badge: "Trending",
    inStock: true
  },
  {
    id: 11,
    name: "Gaming Mouse RGB",
    price: 44.99,
    originalPrice: 69.99,
    rating: 4.6,
    reviews: 534,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    badge: "Best Seller",
    inStock: true
  },
  {
    id: 12,
    name: "Plant Pot Set",
    price: 19.99,
    originalPrice: 34.99,
    rating: 4.3,
    reviews: 198,
    category: "Home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop",
    badge: "New",
    inStock: true
  }
];

export const categories = [
  {
    id: 1,
    name: "Electronics",
    icon: "Laptop",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
    count: 245
  },
  {
    id: 2,
    name: "Fashion",
    icon: "Shirt",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop",
    count: 567
  },
  {
    id: 3,
    name: "Sports",
    icon: "Dumbbell",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
    count: 189
  },
  {
    id: 4,
    name: "Home",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop",
    count: 423
  },
  {
    id: 5,
    name: "Beauty",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
    count: 312
  },
  {
    id: 6,
    name: "Books",
    icon: "BookOpen",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=300&fit=crop",
    count: 678
  }
];

export const flashSaleProducts = products.filter(p => p.badge === "Flash Sale" || p.id <= 4);
export const trendingProducts = products.filter(p => p.badge === "Trending" || p.rating >= 4.5);
export const bestDeals = products.filter(p => p.originalPrice - p.price > 30);
