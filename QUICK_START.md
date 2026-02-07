# Quick Start Guide

## Get Your E-Commerce Store Running in 5 Minutes! 🚀

### Step 1: Install Backend Dependencies
```bash
cd kitchen-appliance-store/backend
npm install
```

### Step 2: Seed Database (Optional - Adds Sample Data)
```bash
node seed.js
```
This creates:
- Admin user: `admin@example.com` / `admin123`
- Regular user: `user@example.com` / `user123`
- 5 sample categories
- 5 sample products

### Step 3: Start Backend Server
```bash
npm run dev
```
✅ Backend running at: http://localhost:5000

### Step 4: Install Frontend Dependencies (New Terminal)
```bash
cd kitchen-appliance-store/frontend
npm install
```

### Step 5: Start Frontend Application
```bash
npm start
```
✅ Frontend running at: http://localhost:3000

## 🎉 You're All Set!

### Access the Application:
- **Client Store**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin (after logging in as admin)
- **API**: http://localhost:5000/api

### Quick Test Flow:

#### As a Customer:
1. Browse products on home page
2. Register a new account
3. Add products to cart
4. Checkout with Cash on Delivery
5. View order history

#### As an Admin:
1. Login with admin credentials (if seeded: admin@example.com / admin123)
2. Navigate to Admin Panel
3. Add/Edit/Delete products
4. Manage categories
5. Update order status
6. Manage users

### Important Notes:
- ✅ MongoDB connection is already configured
- ✅ All APIs are ready to use
- ✅ JWT authentication is set up
- ✅ File upload is configured
- ✅ Cash on Delivery payment is implemented

### Troubleshooting:
- **Backend won't start?** Make sure MongoDB connection string is correct in `.env`
- **Frontend shows errors?** Ensure backend is running on port 5000
- **Can't upload images?** Check that `backend/uploads` folder exists

---

**Need Help?** Check the main README.md for detailed documentation.
