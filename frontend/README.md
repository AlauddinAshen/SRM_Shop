# CCTV + Mobile Shop - Frontend

Frontend application for CCTV + Mobile Shop built with React, Vite, and Tailwind CSS.

## Prerequisites

- Node.js (>= 18.0.0)
- npm or yarn

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
cp .env.example .env
```

4. Update `.env` if your backend runs on a different port:
```
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Features

### Public Pages
- **Home**: Landing page with featured products
- **Products**: Browse all products with category filtering
- **Product Detail**: View product details and add to cart
- **Cart**: Manage cart items
- **Checkout**: Place orders
- **Order Success**: Confirmation page after order placement

### Admin Pages
- **Admin Login**: Admin authentication
- **Dashboard**: Overview of orders, products, and revenue
- **Products Management**: CRUD operations for products
- **Orders Management**: View and update order status

## Configuration

### API URL

The frontend connects to the backend API. Update the API URL in:
- `.env` file: `VITE_API_URL`
- Default: `http://localhost:5000/api`
- Or edit `src/api/axios.js`

### WhatsApp Button

Update the WhatsApp number in `src/components/WhatsAppButton.jsx`:
```jsx
const phoneNumber = '1234567890'; // Replace with your WhatsApp number
```

## Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Set environment variables in Vercel dashboard:
   - `VITE_API_URL`: Your backend API URL

### Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

3. Set environment variables in Netlify dashboard

### Build Configuration

For deployment, make sure to:
1. Update `VITE_API_URL` to your production backend URL
2. Update WhatsApp number in `WhatsAppButton.jsx`
3. Build the project: `npm run build`
4. Deploy the `dist/` folder

## Project Structure

```
frontend/
├── public/              # Static files
├── src/
│   ├── api/
│   │   └── axios.js     # API client configuration
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── WhatsAppButton.jsx
│   ├── contexts/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderSuccess.jsx
│   │   └── admin/
│   │       ├── AdminLogin.jsx
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminProducts.jsx
│   │       ├── AddProduct.jsx
│   │       ├── EditProduct.jsx
│   │       └── AdminOrders.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```
