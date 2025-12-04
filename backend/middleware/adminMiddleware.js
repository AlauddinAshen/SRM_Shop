import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const adminMiddleware = async (req, res, next) => {
  try {
    // Check for token in cookies first, then headers
    const token = req.cookies?.adminToken || req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Authentication required' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    
    // Check if it's a user token (has userId) - reject it
    if (decoded.userId) {
      return res.status(403).json({ 
        success: false,
        message: 'Access denied. Admin privileges required.' 
      });
    }

    // Verify it's an admin token
    if (!decoded.adminId) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token' 
      });
    }

    // Verify admin exists
    const admin = await Admin.findById(decoded.adminId);
    if (!admin) {
      return res.status(401).json({ 
        success: false,
        message: 'Admin not found' 
      });
    }

    req.adminId = decoded.adminId;
    req.admin = admin;
    next();
  } catch (error) {
    return res.status(401).json({ 
      success: false,
      message: 'Invalid or expired token' 
    });
  }
};
