# ProductSale - E-Commerce Website

A secure, full-stack e-commerce website built with React, Node.js, Express, and MongoDB.

## Features

- 🛍️ **Product Management**: Browse products by category, search, and view details
- 🛒 **Shopping Cart**: Add, remove, and update cart items
- 💳 **Payment Integration**: SSLCommerz payment gateway for Bangladesh
- 🔐 **Authentication**: Firebase Authentication (Email/Password + Google)
- 👤 **User Dashboard**: View order history
- 🛡️ **Admin Panel**: Manage products and view all orders
- 🔒 **Security**: JWT tokens, protected routes, HTTPS ready

## Tech Stack

### Frontend
- React 18
- Vite
- React Router
- Tailwind CSS
- Context API
- Firebase Authentication
- Axios

### Backend
- Node.js
- Express
- MongoDB (Mongoose)
- JWT
- SSLCommerz Payment Gateway

## Project Structure

```
productSale/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # Context API providers
│   │   ├── routes/         # Route protection
│   │   ├── services/       # API and Firebase services
│   │   └── App.jsx
│   └── package.json
│
└── server/                 # Node.js backend
    ├── controllers/        # Route controllers
    ├── models/             # MongoDB models
    ├── routes/             # API routes
    ├── middleware/         # Auth middleware
    ├── utils/              # Utility functions
    └── server.js
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Firebase project
- SSLCommerz account (for payments)

### 1. Clone and Install

```bash
# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### 2. Environment Variables

#### Frontend (`client/.env`)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

#### Backend (`server/.env`)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/productsale
JWT_SECRET=your_jwt_secret_key_here
SSLCOMMERZ_STORE_ID=your_sslcommerz_store_id
SSLCOMMERZ_STORE_PASSWORD=your_sslcommerz_store_password
SSLCOMMERZ_IS_LIVE=false
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000
```

### 3. Run the Application

#### Development Mode

```bash
# Terminal 1: Start backend server
cd server
npm run dev

# Terminal 2: Start frontend
cd client
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password and Google)
4. Copy your Firebase config to `client/.env`

### 5. SSLCommerz Setup

1. Sign up at [SSLCommerz](https://www.sslcommerz.com/)
2. Get your Store ID and Store Password
3. Add them to `server/.env`
4. For testing, use sandbox mode (`SSLCOMMERZ_IS_LIVE=false`)

### 6. MongoDB Setup

- **Local MongoDB**: Install and run MongoDB locally
- **MongoDB Atlas**: Create a free cluster and get connection string

Update `MONGODB_URI` in `server/.env`

## Product Categories

The system supports exactly 10 categories:
1. Electronics
2. Clothing
3. Books
4. Home & Garden
5. Sports
6. Toys
7. Beauty
8. Automotive
9. Food & Beverages
10. Health

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products?category=Electronics` - Get products by category

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/verify` - Verify JWT token

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders` - Get user's orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)

### Payment
- `POST /api/payment/initiate` - Initiate payment (protected)
- `GET /api/payment/success` - Payment success callback
- `GET /api/payment/fail` - Payment fail callback
- `GET /api/payment/cancel` - Payment cancel callback

### Admin
- `POST /api/admin/products` - Create product (admin only)
- `PUT /api/admin/products/:id` - Update product (admin only)
- `DELETE /api/admin/products/:id` - Delete product (admin only)
- `GET /api/admin/orders` - Get all orders (admin only)

## Security Features

- JWT token-based authentication
- Protected routes (client and server)
- Admin role-based access control
- Secure payment processing
- Environment variables for sensitive data
- HTTPS ready structure

## Production Deployment

1. Set `NODE_ENV=production` in backend `.env`
2. Update `CLIENT_URL` and `SERVER_URL` with production URLs
3. Enable `SSLCOMMERZ_IS_LIVE=true` for live payments
4. Use MongoDB Atlas or production MongoDB instance
5. Deploy frontend (Vercel, Netlify, etc.)
6. Deploy backend (Heroku, Railway, etc.)
7. Configure HTTPS certificates

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.

# productSale
