import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  const getImageUrl = (image) => {
    if (image?.startsWith('http')) return image;
    return `http://localhost:5000${image}`;
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-12">
        <div className="glass-card p-8 sm:p-12 text-center max-w-md mx-auto">
          <div className="text-6xl mb-4">🛒</div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-4 gradient-text">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-6">Add some products to your cart to continue shopping.</p>
          <Link
            to="/products"
            className="btn-primary inline-block"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8 md:py-12">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 gradient-text text-center">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2">
          <div className="glass-card glass-card-hover p-6 sm:p-8 space-y-6">
            {cart.map((item) => (
              <div key={item.productId} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <img
                  src={getImageUrl(item.product.image)}
                  alt={item.product.name}
                  className="w-full sm:w-24 md:w-28 h-32 sm:h-24 md:h-28 object-cover rounded-xl"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-bold mb-1 truncate">{item.product.name}</h3>
                  <p className="text-base font-semibold gradient-text">Rs. {item.product.price}</p>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-10 h-10 bg-white rounded-xl hover:bg-gray-200 font-bold shadow-md hover:shadow-lg transition-all hover:scale-110 active:scale-95"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-lg font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-10 h-10 bg-white rounded-xl hover:bg-gray-200 font-bold shadow-md hover:shadow-lg transition-all hover:scale-110 active:scale-95"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-lg sm:text-xl font-bold gradient-text">
                      Rs. {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-red-500 hover:text-red-700 font-semibold hover:scale-110 transition-transform"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="glass-card glass-card-hover p-6 sticky top-20">
            <h2 className="text-2xl font-bold mb-6 gradient-text">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span className="font-semibold">Rs. {getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-2xl font-bold gradient-text">Rs. {getTotalPrice().toFixed(2)}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="block w-full btn-primary text-center py-4 mb-4"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/products"
              className="block w-full text-center py-3 text-gray-600 hover:text-[#3F51B5] font-semibold transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
