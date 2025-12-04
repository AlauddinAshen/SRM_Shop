# HOW TO RUN LOCALLY

## Prerequisites
- Node.js >= 18.0.0
- MongoDB (local installation or MongoDB Atlas)

## Step 1: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT_SECRET, email settings
npm run seed
npm run dev
```

Backend runs on `http://localhost:5000`

## Step 2: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## Step 3: Access the Application

- **Frontend**: http://localhost:5173
- **Admin Login**: http://localhost:5173/admin/login
  - Email: `admin@example.com`
  - Password: `Admin@123`

## Step 4: Test Order Flow

1. Browse products at http://localhost:5173/products
2. Add products to cart
3. Go to cart and proceed to checkout
4. Fill in customer details and place order
5. Check admin email for order notification (if email is configured)
6. View orders in admin panel at http://localhost:5173/admin/orders

## Email Testing

### Using Gmail
1. Enable 2-Step Verification in Google Account
2. Generate App Password: Google Account > Security > 2-Step Verification > App Passwords
3. Use app password in backend `.env`:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

### Using Mailtrap (Testing)
1. Sign up at https://mailtrap.io
2. Get SMTP credentials
3. Add to backend `.env`:
   ```
   SMTP_HOST=smtp.mailtrap.io
   SMTP_PORT=2525
   SMTP_USER=your-mailtrap-user
   SMTP_PASS=your-mailtrap-password
   ```

## Image Upload

### Option 1: Cloudinary (Recommended)
1. Sign up at https://cloudinary.com
2. Get credentials and add to backend `.env`:
   ```
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

### Option 2: Local Storage
If Cloudinary is not configured, images are stored in `backend/public/uploads/` automatically.
