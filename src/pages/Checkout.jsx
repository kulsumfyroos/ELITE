import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const { cart, getCartTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Form state
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Shipping information
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    
    // Payment information
    cardName: '',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
  });

  // Loading states
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);
  
  // Calculated values
  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.07; // 7% tax rate
  const total = subtotal + shipping + tax;

  // Form handling
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Validate shipping form
  const validateShippingForm = () => {
    const { fullName, email, phone, address, city, state, zipCode, country } = formData;
    return fullName && email && phone && address && city && state && zipCode && country;
  };

  // Validate payment form
  const validatePaymentForm = () => {
    const { cardName, cardNumber, expiryMonth, expiryYear, cvv } = formData;
    return cardName && cardNumber && cardNumber.length === 16 && expiryMonth && expiryYear && cvv && cvv.length === 3;
  };

  // Handle next step
  const handleNextStep = () => {
    if (step === 1 && validateShippingForm()) {
      setStep(2);
    }
  };

  // Handle previous step
  const handlePreviousStep = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validatePaymentForm()) {
      return;
    }
    
    setIsProcessing(true);
    
    try {
      // In a real app, this would send payment info to a payment processor
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate successful payment
      setIsProcessing(false);
      setIsRedirecting(true);
      
      // Clear cart and redirect to success page
      clearCart();
      
      // In a real app, this would redirect to an order confirmation page with order details
      setTimeout(() => {
        navigate('/success');
      }, 1500);
    } catch (error) {
      setIsProcessing(false);
      console.error('Error processing payment:', error);
      // Handle payment error
    }
  };

  // If cart is empty, redirect to home
  if (!cart.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">You need to add items to your cart before checking out.</p>
          <Link to="/" className="btn-primary inline-flex items-center">
            <span className="mr-2">Shop Now</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  // If user is being redirected to success page
  if (isRedirecting) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <div className="animate-bounce text-6xl mb-4">🎉</div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">Redirecting to confirmation page...</p>
          <div className="mx-auto w-16 h-16">
            <svg className="animate-spin h-16 w-16 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
        <p className="text-gray-600 mt-2">Complete your purchase by providing your shipping and payment details.</p>
      </div>
      
      {/* Checkout steps */}
      <div className="mb-8">
        <div className="flex items-center justify-center">
          <div className={`flex items-center ${step === 1 ? 'text-primary-600' : 'text-gray-500'}`}>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step === 1 ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
              1
            </div>
            <span className="ml-2 font-medium">Shipping</span>
          </div>
          
          <div className={`mx-4 h-1 w-16 ${step === 2 ? 'bg-primary-600' : 'bg-gray-200'}`}></div>
          
          <div className={`flex items-center ${step === 2 ? 'text-primary-600' : 'text-gray-500'}`}>
            <div className={`flex items-center justify-center w-8 h-8 rounded-full ${step === 2 ? 'bg-primary-600 text-white' : 'bg-gray-200'}`}>
              2
            </div>
            <span className="ml-2 font-medium">Payment</span>
          </div>
          
          <div className="mx-4 h-1 w-16 bg-gray-200"></div>
          
          <div className="flex items-center text-gray-500">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-200">
              3
            </div>
            <span className="ml-2 font-medium">Confirmation</span>
          </div>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Checkout form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-lg shadow-sm p-6">
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-lg font-medium text-gray-900">Shipping Information</h2>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2">
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      id="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div className="col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      id="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      id="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="state" className="block text-sm font-medium text-gray-700">
                      State / Province
                    </label>
                    <input
                      type="text"
                      name="state"
                      id="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700">
                      ZIP / Postal Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      id="zipCode"
                      value={formData.zipCode}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                      Country
                    </label>
                    <select
                      id="country"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="input-field mt-1"
                      required
                    >
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="Mexico">Mexico</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Germany">Germany</option>
                      <option value="France">France</option>
                      <option value="Japan">Japan</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!validateShippingForm()}
                    className={`btn-primary flex items-center ${!validateShippingForm() ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    Continue to Payment
                    <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
            
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="text-lg font-medium text-gray-900">Payment Information</h2>
                
                <form onSubmit={handleSubmit}>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="border border-gray-300 rounded p-2">
                        <svg className="h-8 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="36" height="24" rx="4" fill="#1434CB" />
                          <path d="M14.2 9.6H11.6L9.8 16.8H12.4L14.2 9.6Z" fill="white" />
                          <path d="M23 9.6H20.6C20.1 9.6 19.7 9.9 19.5 10.3L17 16.8H19.6L20 15.4H22.6L22.9 16.8H25.5L23 9.6ZM20.8 13.6C20.9 13.3 21.5 11.7 21.5 11.7C21.5 11.7 21.7 11.2 21.8 10.9L21.9 11.6C21.9 11.6 22.3 13.2 22.3 13.6H20.8Z" fill="white" />
                          <path d="M17.6 12.1C17.6 11.7 18 11.3 18.6 11.2C19 11.2 20.1 11.2 20.7 11.9L21.1 9.8C20.5 9.5 19.8 9.4 19.1 9.4C16.7 9.4 15 10.7 15 12.5C15 13.9 16.2 14.6 17.1 15C18 15.4 18.3 15.7 18.3 16.1C18.3 16.7 17.7 17 17 17C15.9 17 15.2 16.7 14.6 16.4L14.2 18.5C15 18.9 16 19 16.9 19C19.5 19 21.2 17.7 21.2 15.8C21.2 13.5 17.6 13.4 17.6 12.1Z" fill="white" />
                          <path d="M9 9.6L6.6 14.9L6.3 13.8C5.9 12.5 4.6 11.1 3.1 10.3L5.3 16.8H8L12 9.6H9Z" fill="white" />
                          <path d="M5.3 10.1H1.5L1.4 10.3C4.3 11 6.2 12.8 7.1 14.9L6.3 10.4C6.2 10.1 5.8 10.1 5.3 10.1Z" fill="#FEBA26" />
                        </svg>
                      </div>
                      <div className="border border-gray-300 rounded p-2">
                        <svg className="h-8 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="36" height="24" rx="4" fill="#252525" />
                          <path d="M14.3 7.1C12.9 7.1 11.7 7.4 10.8 7.8V16.2C11.7 16.6 12.8 16.9 14.3 16.9C17.1 16.9 18.9 15.3 18.9 11.9C18.9 8.8 17.2 7.1 14.3 7.1Z" fill="#FF5F00" />
                          <path d="M10.8 7.8C9.8 8.3 9.1 9.2 9.1 11C9.1 12.8 9.8 13.7 10.8 14.2V7.8Z" fill="#EB001B" />
                          <path d="M24 7.8V16.2H21.9V15.4C21.3 16 20.4 16.4 19.3 16.4C17.4 16.4 16 15.1 16 13.1C16 11.1 17.4 9.7 19.3 9.7C20.3 9.7 21.2 10.1 21.9 10.7V7.8H24Z" fill="white" />
                          <path d="M18.9 11.9C18.9 13.9 20.3 15.3 22.3 15.3C23.4 15.3 24.3 14.9 24.9 14.3V7.9C24.3 7.3 23.4 6.9 22.3 6.9C20.3 6.9 18.9 8.3 18.9 10.3V11.9Z" fill="#00A2E5" />
                        </svg>
                      </div>
                      <div className="border border-gray-300 rounded p-2">
                        <svg className="h-8 w-auto" viewBox="0 0 36 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="36" height="24" rx="4" fill="#2A2A2A" />
                          <path d="M17 7L19 12H16L14 7H17Z" fill="#FDA93A" />
                          <path d="M22 12H25L23 7H20L22 12Z" fill="#FDA93A" />
                          <path d="M13 17H16L17 15H13V17Z" fill="#FDA93A" />
                          <path d="M17 7L19 12L22 7H17Z" fill="#FFFFFF" />
                          <path d="M14 7L16 12L17 7H14Z" fill="#FFFFFF" />
                          <path d="M17 17H20L22 12H19L17 17Z" fill="#FFFFFF" />
                          <path d="M20 7L22 12L25 7H20Z" fill="#FFFFFF" />
                          <path d="M11 17H13V7H11V17Z" fill="#FFFFFF" />
                          <path d="M13 15H17L20 9L18 7H14L13 15Z" fill="#000000" />
                        </svg>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="col-span-2">
                        <label htmlFor="cardName" className="block text-sm font-medium text-gray-700">
                          Name on Card
                        </label>
                        <input
                          type="text"
                          id="cardName"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          className="input-field mt-1"
                          required
                        />
                      </div>
                      
                      <div className="col-span-2">
                        <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">
                          Card Number
                        </label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="XXXX XXXX XXXX XXXX"
                          maxLength="16"
                          className="input-field mt-1"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Expiration Date
                        </label>
                        <div className="grid grid-cols-2 gap-2 mt-1">
                          <select
                            id="expiryMonth"
                            name="expiryMonth"
                            value={formData.expiryMonth}
                            onChange={handleChange}
                            className="input-field"
                            required
                          >
                            <option value="">Month</option>
                            {[...Array(12)].map((_, i) => (
                              <option key={i} value={i + 1}>
                                {String(i + 1).padStart(2, '0')}
                              </option>
                            ))}
                          </select>
                          <select
                            id="expiryYear"
                            name="expiryYear"
                            value={formData.expiryYear}
                            onChange={handleChange}
                            className="input-field"
                            required
                          >
                            <option value="">Year</option>
                            {[...Array(10)].map((_, i) => {
                              const year = new Date().getFullYear() + i;
                              return (
                                <option key={i} value={year}>
                                  {year}
                                </option>
                              );
                            })}
                          </select>
                        </div>
                      </div>
                      
                      <div>
                        <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">
                          CVV
                        </label>
                        <input
                          type="text"
                          id="cvv"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          maxLength="3"
                          placeholder="123"
                          className="input-field mt-1 w-24"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={handlePreviousStep}
                        className="btn-secondary flex items-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="mr-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Back to Shipping
                      </button>
                      <button
                        type="submit"
                        disabled={!validatePaymentForm() || isProcessing}
                        className={`btn-primary flex items-center ${(!validatePaymentForm() || isProcessing) ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {isProcessing ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Processing Payment...
                          </>
                        ) : (
                          <>
                            Complete Order
                            <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
                
                <div className="mt-8 border-t border-gray-200 pt-6">
                  <div className="flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm text-gray-600">Your payment information is secure and encrypted</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Order summary */}
        <div className="lg:col-span-5 mt-8 lg:mt-0">
          <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
            <h2 className="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4">
              {/* Items */}
              <div className="max-h-80 overflow-y-auto pr-2">
                {cart.map((item) => (
                  <div key={item._id} className="flex items-center py-4 border-b border-gray-200">
                    <div className="h-16 w-16 flex-shrink-0 bg-gray-100 rounded-md flex items-center justify-center">
                      {item.image ? (
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          className="h-full w-full object-cover rounded-md"
                        />
                      ) : (
                        <div className="text-2xl text-gray-400">📦</div>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-sm font-medium text-gray-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <div className="ml-4 text-sm font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Calculations */}
              <div className="space-y-2 pt-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  {shipping === 0 ? (
                    <span className="text-green-600 font-medium">FREE</span>
                  ) : (
                    <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
                  )}
                </div>
                
                <div className="flex justify-between text-gray-600">
                  <span>Tax (7%)</span>
                  <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-xl font-bold text-gray-900">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}