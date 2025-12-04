import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config(); // loads .env

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const testMail = async () => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.ADMIN_EMAIL,
      subject: '🛠 Test Mailtrap Email',
      text: 'This is a test email from your CCTV Mobile Shop backend.',
      html: '<b>This is a test email from your CCTV Mobile Shop backend.</b>'
    });
    console.log('✅ Test email sent:', info.messageId);
  } catch (err) {
    console.error('❌ Error sending test email:', err);
  }
};

testMail();
