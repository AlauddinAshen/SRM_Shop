# CCTV + Mobile Shop

A complete full-stack e-commerce application for selling CCTV cameras and mobile phones, built with React + Vite + Tailwind (frontend) and Node.js + Express + Mongoose (backend).

## Features

- 🛍️ **Product Catalog**: Browse products by category (CCTV, Mobile, Accessories)
- 🛒 **Shopping Cart**: Add products to cart and manage quantities
- 📦 **Order Management**: Place orders with customer details
- 👨‍💼 **Admin Panel**: Complete admin dashboard for managing products and orders
- 🔐 **JWT Authentication**: Secure admin login with JWT tokens
- 📧 **Email Notifications**: Automatic email notifications for new orders
- 📸 **Image Upload**: Support for Cloudinary and local image storage
- 📱 **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- 💬 **WhatsApp Integration**: Floating WhatsApp contact button

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router
- Axios
- Context API

### Backend
- Node.js
- Express
- Mongoose (MongoDB)
- JWT Authentication
- Multer (File Upload)
- Cloudinary (Image Storage)
- Nodemailer (Email)

## Project Structure

```
cctv-mobile-shop/
├── frontend/          # React frontend application
├── backend/           # Node.js backend API
└── README.md          # This file
```

## Quick Start

### Prerequisites

- Node.js >= 18.0.0
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration (MongoDB URI, JWT secret, email settings, etc.)

5. Seed admin user:
```bash
npm run seed
```

6. Start development server:
```bash
npm run dev
```

Backend runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Create `.env` file:
```bash
cp .env.example .env
```

Update `VITE_API_URL` if backend runs on different port.

4. Start development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## Default Admin Credentials

- **Email**: `admin@example.com`
- **Password**: `Admin@123`

⚠️ **Change these credentials in production!**

## Environment Variables

### Backend (.env)

See `backend/.env.example` for all required variables:

- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret for JWT token signing
- `ADMIN_EMAIL`: Admin email for seeding
- `ADMIN_PASSWORD`: Admin password for seeding
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: Email configuration
- `CLOUDINARY_*`: Cloudinary credentials (optional)
- `FRONTEND_URL`: Frontend URL for CORS

### Frontend (.env)

- `VITE_API_URL`: Backend API URL (default: `http://localhost:5000/api`)

## Deployment

### Backend (Render / Railway)

1. Set up MongoDB Atlas
2. Push code to GitHub
3. Deploy to Render/Railway
4. Add environment variables
5. Deploy

**Recommended**: Use MongoDB Atlas for database, Cloudinary for images

### Frontend (Vercel / Netlify)

1. Build the project:
```bash
cd frontend
npm run build
```

2. Deploy `dist/` folder to Vercel/Netlify
3. Set `VITE_API_URL` environment variable to production backend URL

## API Endpoints

### Public
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/orders` - Create order

### Admin (Protected)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/products` - Create product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id` - Update order status

## Email Setup

### Gmail (Production)
1. Enable 2-Step Verification
2. Generate App Password
3. Use app password in `SMTP_PASS`

### Mailtrap (Testing)
Use Mailtrap credentials for testing email functionality during development.

## Image Storage

### Cloudinary (Recommended)
1. Sign up at cloudinary.com
2. Get credentials
3. Add to `.env`:
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Local Storage (Fallback)
If Cloudinary is not configured, images are stored in `backend/public/uploads/`.

## Development

### Backend
```bash
cd backend
npm run dev      # Development with nodemon
npm start        # Production
npm run seed     # Seed admin user
```

### Frontend
```bash
cd frontend
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

## License

ISC

## Support

For issues and questions, please open an issue on GitHub.
