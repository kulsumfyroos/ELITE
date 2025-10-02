import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Dummy products for display with more realistic data
  const products = [
    { 
      _id: 1, 
      title: "Wireless Noise-Canceling Headphones",
      description: "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
      price: 199.99,
      salePrice: 159.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D", 
      category: "electronics",
      rating: 4.7,
      reviewCount: 128,
      inStock: true,
    },
    { 
      _id: 2, 
      title: "Ultra HD Smart TV 55\"", 
      description: "4K Ultra HD Smart TV with built-in streaming apps and voice control.",
      price: 699.99, 
      image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHZ8ZW58MHx8MHx8fDA%3D",
      category: "electronics",
      rating: 4.5,
      reviewCount: 96,
      inStock: true,
    },
    { 
      _id: 3, 
      title: "Designer Watch Collection", 
      description: "Elegant designer watch with stainless steel band and sapphire crystal.",
      price: 349.99,
      salePrice: 299.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
      category: "fashion",
      rating: 4.8,
      reviewCount: 75,
      inStock: true,
    },
    { 
      _id: 4, 
      title: "Premium Coffee Maker", 
      description: "Advanced coffee maker with grinder, timer and temperature control.",
      price: 129.99, 
      image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29mZmVlJTIwbWFrZXJ8ZW58MHx8MHx8fDA%3D",
      category: "home",
      rating: 4.3,
      reviewCount: 42,
      inStock: true,
    },
    { 
      _id: 5, 
      title: "Leather Messenger Bag", 
      description: "Genuine leather messenger bag with multiple compartments and adjustable strap.",
      price: 89.99, 
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFnfGVufDB8fDB8fHww",
      category: "fashion",
      rating: 4.6,
      reviewCount: 63,
      inStock: true,
    },
    { 
      _id: 6, 
      title: "Wireless Gaming Mouse", 
      description: "High-precision wireless gaming mouse with programmable buttons and RGB lighting.",
      price: 59.99, 
      salePrice: 49.99,
      image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D",
      category: "electronics",
      rating: 4.4,
      reviewCount: 87,
      inStock: true,
    },
  ];

  useEffect(() => {
    // Simulate loading
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, [category]);

  // Filter products by category and search
  const filteredProducts = products.filter(product => {
    const matchesCategory = category === 'all' || product.category === category;
    const matchesSearch = !searchQuery || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  // Available categories
  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'fashion', name: 'Fashion' },
    { id: 'home', name: 'Home & Kitchen' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white rounded-2xl p-8 mb-10 shadow-lg">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">Welcome to EliteCart</h1>
          <p className="text-lg mb-6">Discover premium products and enjoy a seamless shopping experience.</p>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products..."
              className="w-full p-4 pr-10 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === cat.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        // Loading skeleton
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse">
              <div className="aspect-square bg-gray-200"></div>
              <div className="p-4">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-2xl font-medium text-gray-900 mb-2">No Products Found</h3>
          <p className="text-gray-600">
            We couldn't find any products matching your criteria. Try different filters or search terms.
          </p>
        </div>
      )}
    </div>
  );
}
