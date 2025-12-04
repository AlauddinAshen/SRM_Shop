import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, isUserAuthenticated, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isUserAuthenticated) {
      navigate('/login');
    }
  }, [isUserAuthenticated, loading, navigate]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-3 sm:px-4 py-12 text-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-8 sm:py-12">
      <div className="glass-card glass-card-hover p-8 sm:p-10">
        <h1 className="text-4xl sm:text-5xl font-bold mb-8 gradient-text">
          Welcome, {user.name}! 👋
        </h1>
        
        <div className="space-y-6">
          <div className="glass-card p-6 bg-gradient-to-br from-[#3F51B5]/10 to-[#FF4081]/10">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 gradient-text">Your Information</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#3F51B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="font-medium text-gray-700">Email:</span>
                <span className="text-gray-900">{user.email}</span>
              </div>
              {user.phone && (
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#3F51B5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="font-medium text-gray-700">Phone:</span>
                  <span className="text-gray-900">{user.phone}</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <Link
              to="/products"
              className="glass-card glass-card-hover p-6 text-center group"
            >
              <div className="text-4xl mb-3">🛍️</div>
              <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">Browse Products</h3>
              <p className="text-gray-600 text-sm">Explore our collection</p>
            </Link>
            <Link
              to="/cart"
              className="glass-card glass-card-hover p-6 text-center group"
            >
              <div className="text-4xl mb-3">🛒</div>
              <h3 className="text-xl font-bold mb-2 group-hover:gradient-text transition-all">View Cart</h3>
              <p className="text-gray-600 text-sm">Check your items</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
