import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, user, logout, isAdminAuthenticated, isUserAuthenticated } = useAuth();
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAdminRoute = location.pathname.startsWith('/admin');

  const handleAdminClick = (e) => {
    if (!isAdminAuthenticated) {
      e.preventDefault();
      navigate('/admin/login');
    }
  };

  const navLinks = !isAdminRoute ? (
    <>
      <Link
        to="/"
        onClick={() => setMobileMenuOpen(false)}
        className={`block px-3 py-2 rounded-md text-sm font-medium ${
          location.pathname === '/' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Home
      </Link>
      <Link
        to="/products"
        onClick={() => setMobileMenuOpen(false)}
        className={`block px-3 py-2 rounded-md text-sm font-medium ${
          location.pathname === '/products' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Products
      </Link>
      <Link
        to="/cart"
        onClick={() => setMobileMenuOpen(false)}
        className="relative block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
      >
        Cart
        {cartCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>
                {isUserAuthenticated && (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Dashboard
                  </Link>
                )}
                {!isUserAuthenticated && !isAdminAuthenticated && (
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Login
                  </Link>
                )}
                {isAdminAuthenticated && (
                  <Link
                    to="/admin/dashboard"
                    onClick={(e) => {
                      handleAdminClick(e);
                      setMobileMenuOpen(false);
                    }}
                    className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Admin
                  </Link>
                )}
                {isUserAuthenticated && (
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                )}
    </>
  ) : (
    <>
      <Link
        to="/admin/dashboard"
        onClick={() => setMobileMenuOpen(false)}
        className={`block px-3 py-2 rounded-md text-sm font-medium ${
          location.pathname === '/admin/dashboard' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Dashboard
      </Link>
      <Link
        to="/admin/products"
        onClick={() => setMobileMenuOpen(false)}
        className={`block px-3 py-2 rounded-md text-sm font-medium ${
          location.pathname.startsWith('/admin/products') ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Products
      </Link>
      <Link
        to="/admin/orders"
        onClick={() => setMobileMenuOpen(false)}
        className={`block px-3 py-2 rounded-md text-sm font-medium ${
          location.pathname === '/admin/orders' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        Orders
      </Link>
      <Link
        to="/"
        onClick={() => setMobileMenuOpen(false)}
        className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
      >
        Shop
      </Link>
      <button
        onClick={() => {
          logout();
          setMobileMenuOpen(false);
        }}
        className="block w-full text-left px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
      >
        Logout
      </button>
    </>
  );

  return (
    <nav className="glass-card sticky top-0 z-50 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between h-16 sm:h-18">
          <div className="flex items-center">
            <Link to="/" className="flex items-center px-2 py-2">
              <span className="hidden sm:inline text-xl sm:text-2xl font-bold gradient-text">CCTV + Mobile Shop</span>
              <span className="sm:hidden text-lg font-bold gradient-text">Shop</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            {!isAdminRoute ? (
              <>
                <Link
                  to="/"
                  className={`px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium ${
                    location.pathname === '/' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className={`px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium ${
                    location.pathname === '/products' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Products
                </Link>
                <Link
                  to="/cart"
                  className="relative px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                {isUserAuthenticated && (
                  <Link
                    to="/dashboard"
                    className="px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Dashboard
                  </Link>
                )}
                {!isUserAuthenticated && !isAdminAuthenticated && (
                  <Link
                    to="/login"
                    className="px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Login
                  </Link>
                )}
                {isAdminAuthenticated && (
                  <Link
                    to="/admin/dashboard"
                    onClick={handleAdminClick}
                    className="px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-100"
                  >
                    Admin
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/admin/dashboard"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    location.pathname === '/admin/dashboard' 
                      ? 'bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white shadow-lg' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/products"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    location.pathname.startsWith('/admin/products') 
                      ? 'bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white shadow-lg' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Products
                </Link>
                <Link
                  to="/admin/orders"
                  className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${
                    location.pathname === '/admin/orders' 
                      ? 'bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white shadow-lg' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Orders
                </Link>
                <Link
                  to="/"
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-all"
                >
                  Shop
                </Link>
                <button
                  onClick={logout}
                  className="px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-all"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
