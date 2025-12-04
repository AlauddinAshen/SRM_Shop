import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isUserAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="max-w-7xl mx-auto px-3 sm:px-4 py-12 text-center">Loading...</div>;
  }

  if (!isUserAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
