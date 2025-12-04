import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import api from '../api/axios';

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, getTotalPrice, clearCart } = useCart();
  const { isUserAuthenticated, loading: authLoading, user } = useAuth();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerAddress: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isUserAuthenticated) {
      navigate('/login', { state: { from: '/checkout' } });
    }
  }, [isUserAuthenticated, authLoading, navigate]);

  // Pre-fill form with user data if available
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        customerName: prev.customerName || user.name || '',
        customerPhone: prev.customerPhone || user.phone || '',
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (cart.length === 0) {
      setError('Your cart is empty');
      setLoading(false);
      return;
    }

    try {
      const orderData = {
        ...formData,
        items: cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      };

      const response = await api.post('/orders', orderData);
      
      if (response.data.success) {
        clearCart();
        navigate('/order-success', { state: { orderId: response.data.order._id } });
      } else {
        setError(response.data.message || 'Failed to place order');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      if (error.response?.status === 401) {
        navigate('/login', { state: { from: '/checkout' } });
      } else {
        setError(error.response?.data?.message || 'Failed to place order. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12 flex items-center justify-center min-h-screen">
        <div className="glass-card p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3F51B5] mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isUserAuthenticated) {
    return null; // Will redirect
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12">
        <div className="glass-card p-8 sm:p-12 text-center max-w-md mx-auto">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">Your Cart is Empty</h1>
          <button
            onClick={() => navigate('/products')}
            className="btn-primary mt-4"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8 md:py-12">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 gradient-text text-center">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="glass-card glass-card-hover p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">Shipping Information</h2>
            
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 animate-shake">
                <p className="font-medium">{error}</p>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <label htmlFor="customerName" className="block text-sm font-semibold mb-2 text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  required
                  value={formData.customerName}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label htmlFor="customerPhone" className="block text-sm font-semibold mb-2 text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="customerPhone"
                  required
                  value={formData.customerPhone}
                  onChange={handleChange}
                  className="input-modern"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label htmlFor="customerAddress" className="block text-sm font-semibold mb-2 text-gray-700">
                  Delivery Address *
                </label>
                <textarea
                  id="customerAddress"
                  name="customerAddress"
                  required
                  rows="4"
                  value={formData.customerAddress}
                  onChange={handleChange}
                  className="input-modern resize-none"
                  placeholder="Enter your complete delivery address"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full btn-primary py-4 text-lg ${
                  loading ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Placing Order...
                  </span>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </form>
        </div>

        <div>
          <div className="glass-card glass-card-hover p-6 sticky top-20">
            <h2 className="text-xl sm:text-2xl font-bold mb-6 gradient-text">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {cart.map((item) => (
                <div key={item.productId} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold text-[#3F51B5] ml-2">Rs. {(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold gradient-text">Rs. {getTotalPrice().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
