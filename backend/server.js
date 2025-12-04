import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.js';
import userAuthRoutes from './routes/userAuth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import adminOrderRoutes from './routes/adminOrders.js';
import { authAdmin, adminOnly } from './middleware/authAdmin.js';
import { adminMiddleware } from './middleware/adminMiddleware.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for local uploads
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

// Routes
// User authentication
app.use('/api/auth', userAuthRoutes);

// Admin authentication
app.use('/api/admin', authRoutes);

// Public product routes
app.use('/api/products', productRoutes);

// Admin product routes (protected)
app.use('/api/admin/products', adminMiddleware, productRoutes);

// User order routes (protected - users can create orders)
app.use('/api/orders', orderRoutes);

// Admin order routes (protected - only admins)
app.use('/api/admin/orders', adminMiddleware, adminOrderRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cctv-mobile-shop')
  .then(() => {
    console.log('Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  });
