// sendEmail.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config(); // Load .env

// Create transporter using Mailtrap sandbox
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST, // sandbox.smtp.mailtrap.io
    port: parseInt(process.env.SMTP_PORT), // 2525
    secure: false, // Mailtrap sandbox requires false
    auth: {
      user: process.env.SMTP_USER, // Mailtrap username
      pass: process.env.SMTP_PASS  // Mailtrap password
    }
  });
};

// Send order email
export const sendOrderEmail = async (order, userEmail, userName) => {
  try {
    const transporter = createTransporter();
    const adminEmail = process.env.ADMIN_EMAIL; // Admin inbox

    const itemsList = order.items.map(item => 
      `<tr>
        <td style="padding:8px;border-bottom:1px solid #eee;">${item.product?.name || 'N/A'}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;text-align:center;">${item.quantity}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;text-align:right;">Rs. ${item.price}</td>
        <td style="padding:8px;border-bottom:1px solid #eee;text-align:right;">Rs. ${(item.price*item.quantity).toFixed(2)}</td>
      </tr>`
    ).join('');

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: adminEmail,
      subject: `🛒 New Order #${order._id.toString().slice(-8)} - CCTV Mobile Shop`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#333;max-width:600px;margin:0 auto;padding:20px;background:#f9f9f9;">
          <div style="background:linear-gradient(135deg,#3F51B5 0%,#FF4081 100%);color:white;padding:20px;border-radius:8px 8px 0 0;">
            <h1>🛒 New Order Received!</h1>
          </div>
          <div style="background:white;padding:20px;border-radius:0 0 8px 8px;">
            <div style="background:#f0f4ff;padding:15px;border-radius:5px;margin:15px 0;">
              <p><strong>Order ID:</strong> #${order._id.toString().slice(-8)}</p>
              <p><strong>Customer Name:</strong> ${userName}</p>
              <p><strong>Customer Email:</strong> ${userEmail}</p>
              <p><strong>Phone:</strong> ${order.customerPhone}</p>
              <p><strong>Address:</strong> ${order.customerAddress}</p>
              <p><strong>Status:</strong> <span style="color:orange;">${order.status}</span></p>
              <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
            </div>

            <h3>📦 Order Items:</h3>
            <table style="width:100%;border-collapse:collapse;margin:20px 0;">
              <thead>
                <tr>
                  <th style="background:#f5f5f5;padding:12px;text-align:left;border-bottom:2px solid #ddd;">Product</th>
                  <th style="padding:12px;border-bottom:2px solid #ddd;text-align:center;">Quantity</th>
                  <th style="padding:12px;border-bottom:2px solid #ddd;text-align:right;">Price</th>
                  <th style="padding:12px;border-bottom:2px solid #ddd;text-align:right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsList}
              </tbody>
            </table>

            <div style="font-size:18px;font-weight:bold;color:#3F51B5;text-align:right;padding-top:10px;border-top:2px solid #ddd;">
              Total Amount: Rs. ${order.totalAmount.toFixed(2)}
            </div>

            <p style="margin-top:30px;padding-top:20px;border-top:1px solid #eee;color:#666;">
              Please process this order as soon as possible.
            </p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Order email sent successfully to', adminEmail);
    return true;

  } catch (err) {
    console.error('❌ Error sending order email:', err);
    return false;
  }
};

// Optional: test email function
export const testEmail = async () => {
  const testOrder = {
    _id: '1234567890abcdef',
    items: [{ product: { name: 'CCTV Camera' }, quantity: 2, price: 1500 }],
    customerPhone: '9876543210',
    customerAddress: '123 Test Street',
    status: 'Pending',
    totalAmount: 3000,
    createdAt: new Date()
  };
  await sendOrderEmail(testOrder, 'user@example.com', 'Test User');
};
