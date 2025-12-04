import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const { addToCart } = useCart();
  const { isUserAuthenticated } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (image) => {
    if (image?.startsWith('http')) return image;
    return `http://localhost:5000${image}`;
  };

  const filteredProducts =
    category === 'all'
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8 md:py-12">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 gradient-text text-center">
        All Products
      </h1>

      {/* Category Filter */}
      <div className="mb-4 sm:mb-6 flex flex-wrap justify-center gap-2 sm:gap-3">
        {['all', 'cctv', 'mobile', 'accessories'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
              category === cat
                ? 'bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="glass-card h-64 animate-pulse">
              <div className="h-32 bg-gray-200 rounded-t-2xl"></div>
              <div className="p-2 space-y-1">
                <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                <div className="h-2 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredProducts.map((product) => (
            <div
              key={product._id}
              className="glass-card glass-card-hover overflow-hidden group text-sm"
            >
              <Link to={`/products/${product._id}`}>
                <div className="relative overflow-hidden h-32 sm:h-36">
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <div className="p-2 sm:p-3">
                <Link to={`/products/${product._id}`}>
                  <h3 className="font-bold mb-1 line-clamp-1 group-hover:text-[#3F51B5]">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-1 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-bold gradient-text">Rs. {product.price}</p>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-gradient-to-r from-[#3F51B5] to-[#5C6BC0] text-white px-3 py-1.5 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 text-xs sm:text-sm"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredProducts.length === 0 && (
        <div className="text-center py-6 sm:py-8 text-gray-500">
          No products found
        </div>
      )}
    </div>
  );
};

export default Products;
