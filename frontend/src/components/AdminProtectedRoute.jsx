import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const AdminProtectedRoute = ({ children }) => {
  const { isAdminAuthenticated, isUserAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="max-w-7xl mx-auto px-3 sm:px-4 py-12 text-center">Loading...</div>;
  }

  // If user is authenticated but not admin, redirect to home
  if (isUserAuthenticated && !isAdminAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // If not authenticated at all, redirect to admin login
  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default AdminProtectedRoute;
