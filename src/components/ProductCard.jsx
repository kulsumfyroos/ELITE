import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart, isInCart, getItemQuantity } = useCart();
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setIsAddingToCart(true);
    
    // Simulate async operation (you can replace with actual API call)
    setTimeout(() => {
      addToCart(product);
      setIsAddingToCart(false);
    }, 200);
  };

  const itemInCart = isInCart(product._id);
  const quantity = getItemQuantity(product._id);

  return (
    <div className="card group hover:scale-105 transform transition-all duration-300">
      <Link to={`/product/${product._id}`} className="block">
        {/* Product Image */}
        <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="text-gray-400 text-6xl">📦</div>
          )}
          
          {/* Sale badge */}
          {product.salePrice && (
            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              SALE
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {product.title}
          </h3>
          
          {product.description && (
            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
              {product.description}
            </p>
          )}

          {/* Price */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-2xl font-bold text-primary-600">
              ${product.salePrice || product.price}
            </span>
            {product.salePrice && (
              <span className="text-gray-500 line-through text-lg">
                ${product.price}
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-1 mb-4">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-sm">
                  {star <= (product.rating || 4) ? '⭐' : '☆'}
                </span>
              ))}
            </div>
            <span className="text-gray-500 text-sm">
              ({product.reviewCount || 12} reviews)
            </span>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="px-4 pb-4">
        <button
          onClick={handleAddToCart}
          disabled={isAddingToCart}
          className={`w-full font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 ${
            itemInCart
              ? 'bg-green-100 text-green-700 border border-green-200'
              : 'btn-primary hover:shadow-lg'
          } ${isAddingToCart ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isAddingToCart ? (
            <>
              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Adding...</span>
            </>
          ) : itemInCart ? (
            <>
              <span>✓</span>
              <span>In Cart ({quantity})</span>
            </>
          ) : (
            <>
              <span>🛒</span>
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
