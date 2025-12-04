import { useLocation, Link } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-4 lg:px-8 py-12">
      <div className="glass-card glass-card-hover p-8 sm:p-12 text-center">
        <div className="mb-6">
          <div className="inline-block p-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full mb-4">
            <svg
              className="w-16 h-16 sm:w-20 sm:h-20 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text">Order Placed Successfully!</h1>
        <p className="text-lg text-gray-600 mb-6">
          Thank you for your order. We have received your order and will process it soon.
        </p>
        {orderId && (
          <div className="glass-card p-4 mb-6 inline-block">
            <p className="text-sm text-gray-600 mb-1">Order ID</p>
            <p className="text-xl font-bold gradient-text break-all">#{orderId.slice(-8).toUpperCase()}</p>
          </div>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            to="/products"
            className="btn-primary"
          >
            Continue Shopping
          </Link>
          <Link
            to="/"
            className="btn-secondary"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
