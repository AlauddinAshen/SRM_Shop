import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { sendOrderEmail } from '../utils/sendEmail.js';

export const createOrder = async (req, res) => {
  try {
    const { customerName, customerPhone, customerAddress, items } = req.body;

    // Get user info from authenticated request
    const userId = req.userId;
    let user = null;
    if (userId) {
      user = await User.findById(userId);
    }

    // Use authenticated user's info as fallback
    const userName = customerName || user?.name || '';
    const userEmail = user?.email || '';
    const userPhone = customerPhone || user?.phone || '';

    if (!userName || !userPhone || !customerAddress || !items || items.length === 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing required fields' 
      });
    }

    // Calculate total and validate products
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ 
          success: false,
          message: `Product ${item.productId} not found` 
        });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          success: false,
          message: `Insufficient stock for ${product.name}` 
        });
      }

      const itemTotal = product.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });

      // Update stock
      product.stock -= item.quantity;
      await product.save();
    }

    const order = new Order({
      customerName: userName,
      customerPhone: userPhone,
      customerAddress,
      items: orderItems,
      totalAmount
    });

    await order.save();
    
    // Populate product details for email
    await order.populate('items.product');
    
    // Send email notification (don't block if it fails)
    try {
      if (userEmail && userName) {
        await sendOrderEmail(order, userEmail, userName);
      } else {
        // Fallback if user info not available
        await sendOrderEmail(order, userPhone || '', userName || order.customerName);
      }
    } catch (emailError) {
      console.error('Email sending failed, but order was created:', emailError);
    }

    res.status(201).json({
      success: true,
      order
    });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error', 
      error: error.message 
    });
  }
};
