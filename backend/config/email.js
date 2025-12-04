import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

export const sendOrderEmail = async (order) => {
  try {
    const transporter = createTransporter();
    const adminEmail = process.env.ADMIN_EMAIL_NOTIFY || process.env.ADMIN_EMAIL || 'admin@example.com';

    const itemsList = order.items.map(item => 
      `- ${item.product?.name || 'N/A'} (Qty: ${item.quantity}) - Rs. ${item.price * item.quantity}`
    ).join('\n');

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: adminEmail,
      subject: `New Order #${order._id} - CCTV Mobile Shop`,
      html: `
        <h2>New Order Received</h2>
        <p><strong>Order ID:</strong> ${order._id}</p>
        <p><strong>Customer Name:</strong> ${order.customerName}</p>
        <p><strong>Phone:</strong> ${order.customerPhone}</p>
        <p><strong>Address:</strong> ${order.customerAddress}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        
        <h3>Order Items:</h3>
        <pre>${itemsList}</pre>
        
        <p><strong>Total Amount:</strong> Rs. ${order.totalAmount}</p>
        
        <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleString()}</p>
        
        <p>Please process this order as soon as possible.</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Order email sent successfully');
  } catch (error) {
    console.error('Error sending order email:', error);
    // Don't throw error - order should still be created even if email fails
  }
};
