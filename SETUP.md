# ProductSale Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Frontend
cd client
npm install

# Backend
cd ../server
npm install
```

### 2. Environment Setup

#### Frontend Environment (`client/.env`)
Create `client/.env` file with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

#### Backend Environment (`server/.env`)
Create `server/.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/productsale
JWT_SECRET=your_super_secret_jwt_key_min_32_characters
SSLCOMMERZ_STORE_ID=your_store_id
SSLCOMMERZ_STORE_PASSWORD=your_store_password
SSLCOMMERZ_IS_LIVE=false
NODE_ENV=development
CLIENT_URL=http://localhost:3000
SERVER_URL=http://localhost:5000
```

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing
3. Enable Authentication:
   - Go to Authentication > Sign-in method
   - Enable "Email/Password"
   - Enable "Google" provider
4. Copy your Firebase config to `client/.env`

### 4. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB locally
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `server/.env`

### 5. SSLCommerz Setup

1. Sign up at [SSLCommerz](https://www.sslcommerz.com/)
2. Get your Store ID and Store Password from dashboard
3. For testing, use sandbox credentials
4. Add credentials to `server/.env`

**Test Credentials (Sandbox):**
- Store ID: `testbox`
- Store Password: `qwerty`

### 6. Seed Initial Products

```bash
cd server
npm run seed
```

This will create sample products in all 10 categories.

### 7. Run the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 8. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Creating Admin User

To create an admin user, you can use MongoDB directly or create a script:

```javascript
// In MongoDB shell or MongoDB Compass
use productsale
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

Or create a new admin user:
```javascript
db.users.insertOne({
  uid: "admin_uid",
  email: "admin@example.com",
  name: "Admin User",
  role: "admin",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## Testing Payment

For testing payments in sandbox mode:
- Use test card: `4111111111111111`
- CVV: Any 3 digits
- Expiry: Any future date
- OTP: `123456`

## Troubleshooting

### MongoDB Connection Error
- Check if MongoDB is running
- Verify `MONGODB_URI` is correct
- Check firewall settings

### Firebase Authentication Error
- Verify all Firebase env variables are set
- Check Firebase project settings
- Ensure Email/Password and Google auth are enabled

### SSLCommerz Payment Error
- Verify Store ID and Password
- Check if using correct environment (sandbox vs live)
- Verify callback URLs are accessible

### CORS Error
- Ensure backend CORS is configured
- Check if frontend URL matches in CORS settings

## Production Deployment

1. Set `NODE_ENV=production`
2. Update `CLIENT_URL` and `SERVER_URL` with production URLs
3. Set `SSLCOMMERZ_IS_LIVE=true` for live payments
4. Use strong `JWT_SECRET` (at least 32 characters)
5. Enable HTTPS
6. Configure MongoDB Atlas or production MongoDB
7. Set up environment variables on hosting platform

## Support

For issues, check:
- MongoDB connection
- Firebase configuration
- SSLCommerz credentials
- Environment variables

