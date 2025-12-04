import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const authAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    
    // Check if it's a user token (has userId) - reject it
    if (decoded.userId) {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    // Verify it's an admin token
    if (!decoded.adminId) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    // Verify admin exists
    const admin = await Admin.findById(decoded.adminId);
    if (!admin) {
      return res.status(401).json({ message: 'Admin not found' });
    }

    req.adminId = decoded.adminId;
    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

// Alias for adminOnly (same as authAdmin but more explicit)
export const adminOnly = authAdmin;
