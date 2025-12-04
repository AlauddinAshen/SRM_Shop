import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { isAdminAuthenticated, loading: authLoading } = useAuth();
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalProducts: 0,
    totalRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAdminAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAdminAuthenticated, authLoading, navigate]);

  useEffect(() => {
    if (isAdminAuthenticated) {
      fetchStats();
    }
  }, [isAdminAuthenticated]);

  const fetchStats = async () => {
    try {
      const [ordersRes, productsRes] = await Promise.all([
        api.get('/admin/orders'),
        api.get('/products'),
      ]);

      const orders = ordersRes.data;
      const products = productsRes.data;

      const totalRevenue = orders
        .filter(o => o.status === 'completed')
        .reduce((sum, order) => sum + order.totalAmount, 0);

      setStats({
        totalOrders: orders.length,
        pendingOrders: orders.filter(o => o.status === 'pending').length,
        totalProducts: products.length,
        totalRevenue,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center">Loading...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8 md:py-12">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 gradient-text">Admin Dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
        <div className="glass-card glass-card-hover p-6 text-center">
          <div className="text-3xl mb-2">📦</div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Orders</h3>
          <p className="text-3xl sm:text-4xl font-bold gradient-text">{stats.totalOrders}</p>
        </div>
        <div className="glass-card glass-card-hover p-6 text-center">
          <div className="text-3xl mb-2">⏳</div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Pending Orders</h3>
          <p className="text-3xl sm:text-4xl font-bold text-orange-500">{stats.pendingOrders}</p>
        </div>
        <div className="glass-card glass-card-hover p-6 text-center">
          <div className="text-3xl mb-2">🛍️</div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Products</h3>
          <p className="text-3xl sm:text-4xl font-bold text-green-500">{stats.totalProducts}</p>
        </div>
        <div className="glass-card glass-card-hover p-6 text-center">
          <div className="text-3xl mb-2">💰</div>
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Revenue</h3>
          <p className="text-lg sm:text-xl md:text-2xl font-bold gradient-text truncate">Rs. {stats.totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <div className="glass-card glass-card-hover p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/admin/products/add')}
            className="btn-primary py-4"
          >
            Add New Product
          </button>
          <button
            onClick={() => navigate('/admin/products')}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Manage Products
          </button>
          <button
            onClick={() => navigate('/admin/orders')}
            className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
          >
            View Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
