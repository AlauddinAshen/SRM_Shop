import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for tokens in localStorage (fallback) or cookies
    // Cookies are handled by httpOnly, but we can check localStorage for UI state
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken) {
      setAdmin({ token: adminToken });
    }

    const userToken = localStorage.getItem('userToken');
    if (userToken) {
      setUser({ token: userToken });
    }
    
    // Optionally verify tokens with backend
    // For now, we'll rely on cookie-based auth and localStorage for UI state
    setLoading(false);
  }, []);

  // Admin login
  const adminLogin = async (email, password) => {
    try {
      const response = await api.post('/admin/login', { email, password });
      const { token, admin: adminData } = response.data;
      // Store token in localStorage for UI state (cookie is httpOnly)
      localStorage.setItem('adminToken', token);
      localStorage.removeItem('userToken'); // Remove user token if exists
      setAdmin({ ...adminData, token });
      setUser(null); // Clear user
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  // User login
  const userLogin = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token, user: userData } = response.data;
      // Store token in localStorage for UI state (cookie is httpOnly)
      localStorage.setItem('userToken', token);
      localStorage.removeItem('adminToken'); // Remove admin token if exists
      setUser({ ...userData, token });
      setAdmin(null); // Clear admin
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      };
    }
  };

  // Admin logout
  const adminLogout = () => {
    localStorage.removeItem('adminToken');
    setAdmin(null);
  };

  // User logout
  const userLogout = () => {
    localStorage.removeItem('userToken');
    setUser(null);
  };

  // General logout (clears both)
  const logout = () => {
    adminLogout();
    userLogout();
  };

  const value = {
    // Admin
    admin,
    adminLogin,
    adminLogout,
    isAdminAuthenticated: !!admin,
    
    // User
    user,
    userLogin,
    userLogout,
    isUserAuthenticated: !!user,
    
    // General
    logout,
    loading,
    isAuthenticated: !!admin || !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
