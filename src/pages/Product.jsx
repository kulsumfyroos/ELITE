import { useState, useEffect } from 'react';
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const { addToCart, updateQuantity, isInCart, getItemQuantity } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Fetch product data
  useEffect(() => {
    setLoading(true);

    // In a real app, this would be an API call
    // Simulate API delay
    setTimeout(() => {
      // Dummy products (in a real app, fetch from API)
      const dummyProducts = [
        { 
          _id: 1, 
          title: "Wireless Noise-Canceling Headphones",
          description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and comfortable over-ear design. Features Bluetooth 5.2 connectivity, built-in microphone for calls, and intuitive touch controls. Enjoy immersive sound with deep bass and crisp highs.",
          price: 199.99,
          salePrice: 159.99,
          image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
          category: "electronics",
          rating: 4.7,
          reviewCount: 128,
          inStock: true,
          images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGhlYWRwaG9uZXN8ZW58MHx8MHx8fDA%3D"
          ],
          specs: [
            { name: "Battery Life", value: "Up to 30 hours" },
            { name: "Connectivity", value: "Bluetooth 5.2" },
            { name: "Noise Cancellation", value: "Active" },
            { name: "Weight", value: "250g" },
            { name: "Warranty", value: "2 Years" }
          ],
          variants: [
            { name: "Black", colorCode: "#000000" },
            { name: "Silver", colorCode: "#C0C0C0" },
            { name: "Blue", colorCode: "#1E3A8A" }
          ],
          stock: 24
        },
        { 
          _id: 2, 
          title: "Ultra HD Smart TV 55\"", 
          description: "4K Ultra HD Smart TV with built-in streaming apps, voice control, and stunning picture quality. Features HDR technology for vibrant colors, multiple HDMI ports for connectivity, and a sleek, modern design that complements any living space.",
          price: 699.99, 
          image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHZ8ZW58MHx8MHx8fDA%3D",
          category: "electronics",
          rating: 4.5,
          reviewCount: 96,
          inStock: true,
          images: [
            "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHZ8ZW58MHx8MHx8fDA%3D",
            "https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8dHZ8ZW58MHx8MHx8fDA%3D",
            "https://images.unsplash.com/photo-1461151304267-38535e780c79?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8dHZ8ZW58MHx8MHx8fDA%3D"
          ],
          specs: [
            { name: "Display", value: "55\" 4K Ultra HD" },
            { name: "Resolution", value: "3840 x 2160" },
            { name: "HDR", value: "Yes" },
            { name: "Smart Features", value: "Built-in Streaming Apps" },
            { name: "Warranty", value: "3 Years" }
          ],
          variants: [
            { name: "55\"", colorCode: "" },
            { name: "65\"", colorCode: "" },
            { name: "75\"", colorCode: "" }
          ],
          stock: 12
        },
        { 
          _id: 3, 
          title: "Designer Watch Collection", 
          description: "Elegant designer watch with stainless steel band and sapphire crystal. Features precision quartz movement, water resistance up to 50 meters, and luminous hands for visibility in low light. A perfect blend of style and functionality for any occasion.",
          price: 349.99,
          salePrice: 299.99,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
          category: "fashion",
          rating: 4.8,
          reviewCount: 75,
          inStock: true,
          images: [
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
            "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2F0Y2h8ZW58MHx8MHx8fDA%3D",
            "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D"
          ],
          specs: [
            { name: "Movement", value: "Quartz" },
            { name: "Case Material", value: "Stainless Steel" },
            { name: "Water Resistance", value: "50 meters" },
            { name: "Band Material", value: "Leather" },
            { name: "Warranty", value: "1 Year" }
          ],
          variants: [
            { name: "Black Leather", colorCode: "#000000" },
            { name: "Brown Leather", colorCode: "#8B4513" },
            { name: "Silver Mesh", colorCode: "#C0C0C0" }
          ],
          stock: 18
        },
      ];

      const productData = dummyProducts.find(p => p._id === Number(id));
      setProduct(productData || null);
      setLoading(false);
    }, 600);
  }, [id]);

  const handleQuantityChange = (value) => {
    setQuantity(Math.max(1, Math.min(product?.stock || 10, value)));
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        ...product,
        quantity
      });
      setShowSuccessMessage(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    }
  };

  const cartQuantity = isInCart(Number(id)) ? getItemQuantity(Number(id)) : 0;
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <div className="w-16 h-16">
            <svg className="animate-spin h-16 w-16 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <p className="mt-4 text-lg text-gray-500">Loading product...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16 bg-white rounded-lg shadow-sm">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you are looking for might have been removed or doesn't exist.</p>
          <Link to="/" className="btn-primary inline-flex items-center">
            <span className="mr-2">Return to Shop</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex mb-8 text-sm text-gray-500">
        <Link to="/" className="hover:text-gray-700">Home</Link>
        <span className="mx-2">/</span>
        <Link to="/" className="hover:text-gray-700">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.title}</span>
      </nav>

      <div className="lg:grid lg:grid-cols-2 lg:gap-12">
        {/* Product Images */}
        <div className="mb-10 lg:mb-0">
          {/* Main Image */}
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
            <img 
              src={product.images[activeImage]} 
              alt={product.title} 
              className="w-full h-full object-contain"
            />
          </div>
          
          {/* Thumbnail Images */}
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button 
                  key={index} 
                  onClick={() => setActiveImage(index)}
                  className={`aspect-square bg-gray-100 rounded-md overflow-hidden border-2 transition-all ${
                    activeImage === index ? 'border-primary-600' : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={image} 
                    alt={`${product.title} - Image ${index + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">{product.title}</h1>
          
          {/* Rating */}
          <div className="flex items-center mb-6">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg 
                  key={star}
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-5 w-5 ${star <= Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-gray-500">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mb-6">
            {product.salePrice ? (
              <div className="flex items-center">
                <span className="text-3xl font-bold text-gray-900">${product.salePrice.toFixed(2)}</span>
                <span className="ml-2 text-lg text-gray-500 line-through">${product.price.toFixed(2)}</span>
                <span className="ml-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                  {Math.round((product.price - product.salePrice) / product.price * 100)}% OFF
                </span>
              </div>
            ) : (
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
            )}
            
            {/* Availability */}
            <div className="mt-2">
              {product.stock > 0 ? (
                <span className="text-green-600 font-medium flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="text-red-600 font-medium flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="prose prose-sm max-w-none mb-8 text-gray-600">
            <p>{product.description}</p>
          </div>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-medium text-gray-900 mb-4">Available Options</h3>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((variant, index) => (
                  <button
                    key={index}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    {variant.colorCode && (
                      <span 
                        className="inline-block w-4 h-4 rounded-full mr-2" 
                        style={{ backgroundColor: variant.colorCode }}
                      ></span>
                    )}
                    {variant.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to Cart */}
          {product.stock > 0 && (
            <div className="flex flex-col space-y-4">
              {/* Quantity Selector */}
              <div className="flex items-center">
                <span className="text-gray-700 mr-4">Quantity</span>
                <div className="flex border border-gray-300 rounded-md">
                  <button
                    onClick={() => handleQuantityChange(quantity - 1)}
                    className="px-3 py-1 border-r border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 rounded-l-md"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                    min="1"
                    max={product.stock}
                    className="w-14 text-center border-none focus:ring-0"
                  />
                  <button
                    onClick={() => handleQuantityChange(quantity + 1)}
                    className="px-3 py-1 border-l border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 rounded-r-md"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Add to Cart Button & Success Message */}
              <div className="flex flex-col">
                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    className="btn-primary px-6 py-3 flex-grow flex items-center justify-center space-x-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                    </svg>
                    <span>{cartQuantity > 0 ? 'Add More to Cart' : 'Add to Cart'}</span>
                  </button>
                  
                  <Link
                    to="/cart"
                    className="btn-secondary px-6 py-3 flex items-center justify-center"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    View Cart
                  </Link>
                </div>
                
                {/* Success Message */}
                {showSuccessMessage && (
                  <div className="mt-4 bg-green-50 text-green-800 px-4 py-2 rounded-md flex items-center animate-fade-in">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Added to cart successfully!</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div className="mt-8 border-t border-gray-200 pt-8">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Specifications</h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6">
                {product.specs.map((spec, index) => (
                  <div key={index} className="border-b border-gray-200 pb-2">
                    <dt className="text-sm font-medium text-gray-500">{spec.name}</dt>
                    <dd className="mt-1 text-sm text-gray-900">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
