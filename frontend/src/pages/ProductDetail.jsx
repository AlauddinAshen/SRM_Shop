import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../contexts/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
      navigate('/products');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (image) => {
    if (image?.startsWith('http')) return image;
    return `http://localhost:5000${image}`;
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 md:py-12 text-center">Loading...</div>;
  }

  if (!product) {
    return <div className="max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 md:py-12 text-center">Product not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
        <div className="glass-card glass-card-hover overflow-hidden">
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="w-full h-80 sm:h-96 md:h-[500px] object-cover"
          />
        </div>
        <div className="glass-card p-6 sm:p-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text">{product.name}</h1>
          <p className="text-3xl sm:text-4xl font-bold gradient-text mb-6">Rs. {product.price}</p>
          <div className="mb-6">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
              product.category === 'cctv' ? 'bg-purple-100 text-purple-800' :
              product.category === 'mobile' ? 'bg-blue-100 text-blue-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </span>
          </div>
          <p className="text-base sm:text-lg text-gray-700 mb-6 leading-relaxed">{product.description}</p>
          
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-3 text-gray-700">Quantity:</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-all duration-200 hover:scale-110 active:scale-95"
              >
                -
              </button>
              <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-all duration-200 hover:scale-110 active:scale-95"
              >
                +
              </button>
            </div>
          </div>

          <div className="mb-6">
            <p className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-4 rounded-xl text-lg font-bold text-white transition-all duration-300 ${
              product.stock > 0
                ? 'btn-primary'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
