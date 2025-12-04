import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const authMiddleware = async (req, res, next) => {
  try {
    // Check for token in cookies first, then headers
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Authentication required' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    
    // Check if it's an admin token (has adminId)
    if (decoded.adminId) {
      return res.status(403).json({ 
        success: false,
        message: 'User access required. Please use user login.' 
      });
    }

    // Verify it's a user token
    if (!decoded.userId) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token' 
      });
    }

    // Verify user exists
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ 
        success: false,
        message: 'User not found' 
      });
    }

    req.userId = decoded.userId;
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ 
      success: false,
      message: 'Invalid or expired token' 
    });
  }
};
