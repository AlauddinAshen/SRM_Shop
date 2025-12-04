# CCTV + Mobile Shop - Backend

Backend API for CCTV + Mobile Shop built with Node.js, Express, and Mongoose.

## Prerequisites

- Node.js (>= 18.0.0)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
   - `MONGO_URI`: MongoDB connection string
   - `JWT_SECRET`: Secret key for JWT tokens
   - `ADMIN_EMAIL`: Admin email for seeding (default: admin@example.com)
   - `ADMIN_PASSWORD`: Admin password for seeding (default: Admin@123)
   - Email configuration (SMTP settings)
   - Cloudinary credentials (optional)

## Database Setup

### Seed Admin User

Run the seed script to create the initial admin user:

```bash
npm run seed
```

This will create an admin with:
- Email: `admin@example.com` (or from `.env`)
- Password: `Admin@123` (or from `.env`)

## Running the Server

### Development Mode

```bash
npm run dev
```

The server will start on `http://localhost:5000` (or PORT from `.env`).

### Production Mode

```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/admin/login` - Admin login

### Products (Public)
- `GET /api/products` - Get all active products
- `GET /api/products/:id` - Get single product

### Products (Admin - Protected)
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product

### Orders
- `POST /api/orders` - Create order (public)
- `GET /api/admin/orders` - Get all orders (admin)
- `PUT /api/admin/orders/:id` - Update order status (admin)

## Image Upload

The backend supports two image storage options:

### Cloudinary (Recommended)
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your cloud name, API key, and API secret
3. Add to `.env`:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
   OR use the full URL:
   ```
   CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
   ```

### Local Storage (Fallback)
If Cloudinary is not configured, images are stored in `public/uploads/`. Make sure this directory exists or it will be created automatically.

## Email Configuration

The backend sends order notifications via email using Nodemailer.

### Gmail Setup
1. Enable 2-Step Verification in your Google Account
2. Generate an App Password:
   - Go to Google Account > Security > 2-Step Verification > App Passwords
   - Generate a password for "Mail"
3. Use this app password in `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ADMIN_EMAIL_NOTIFY=admin@example.com
   ```

### Mailtrap (Testing)
For testing, you can use Mailtrap:
```
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your-mailtrap-user
SMTP_PASS=your-mailtrap-password
```

## Deployment

### Render / Railway

1. Set up MongoDB Atlas and get connection string
2. Add environment variables in your hosting platform
3. Deploy:
   - Render: Connect your GitHub repo
   - Railway: Use their CLI or dashboard

### Environment Variables for Production
- `MONGO_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Strong random secret
- `FRONTEND_URL`: Your frontend URL
- `SMTP_*`: Email configuration
- `CLOUDINARY_*`: Cloudinary credentials (recommended)

## Project Structure

```
backend/
├── config/
│   ├── cloudinary.js    # Image upload configuration
│   └── email.js         # Email sending configuration
├── middleware/
│   └── authAdmin.js     # JWT authentication middleware
├── models/
│   ├── Admin.js         # Admin model
│   ├── Product.js       # Product model
│   └── Order.js         # Order model
├── routes/
│   ├── auth.js          # Authentication routes
│   ├── products.js      # Product routes
│   └── orders.js        # Order routes
├── scripts/
│   └── seedAdmin.js     # Admin seeding script
├── public/
│   └── uploads/         # Local image storage
├── server.js            # Main server file
└── package.json
```
