# Quick Start - 3 Applications

## 🚀 Start All 3 Apps in 5 Minutes!

---

## Step 1: Install Dependencies

### Backend:
```bash
cd kitchen-appliance-store/backend
npm install
```

### Frontend (Client):
```bash
cd kitchen-appliance-store/frontend
npm install
```

### Admin Panel:
```bash
cd kitchen-appliance-store/admin
npm install
```

---

## Step 2: Start Applications

### Terminal 1 - Backend API:
```bash
cd kitchen-appliance-store/backend
npm run dev
```
✅ Backend running at: **http://localhost:5000**

### Terminal 2 - Client Store:
```bash
cd kitchen-appliance-store/frontend
npm start
```
✅ Client running at: **http://localhost:3000**

### Terminal 3 - Admin Panel:
```bash
cd kitchen-appliance-store/admin
npm start
```
✅ Admin running at: **http://localhost:3001**

---

## Step 3: Access Applications

### 🛍️ Client Store (Customers):
- **URL:** http://localhost:3000
- **Purpose:** Shopping, browsing products
- **Login:** Any user account

### 🛠️ Admin Panel (Management):
- **URL:** http://localhost:3001
- **Purpose:** Manage products, orders, users
- **Login:** Admin accounts only

### 🔌 Backend API:
- **URL:** http://localhost:5000
- **Purpose:** API endpoints
- **Test:** http://localhost:5000/api

---

## Step 4: Create Admin Account

### Option 1: Seed Database (Recommended)
```bash
cd backend
node seed.js
```
**Admin Login:** admin@example.com / admin123

### Option 2: Manual Setup
1. Register at http://localhost:3000/register
2. Go to MongoDB
3. Find your user
4. Set `isAdmin: true`
5. Login at http://localhost:3001

---

## 📱 App Overview

| Feature | Client (3000) | Admin (3001) |
|---------|--------------|--------------|
| Browse Products | ✅ | ✅ |
| Shopping Cart | ✅ | ❌ |
| Checkout | ✅ | ❌ |
| Add Products | ❌ | ✅ |
| Manage Orders | ❌ | ✅ |
| Analytics | ❌ | ✅ |
| SEO Settings | ❌ | ✅ |

---

## 🔗 Navigation Between Apps

### From Client to Admin:
- Login as admin
- Click "Admin Panel" link in navbar
- Opens http://localhost:3001

### From Admin to Client:
- Click "View Store" in admin navbar
- Opens http://localhost:3000

---

## ✅ Verify Everything Works

### Test Backend:
```bash
curl http://localhost:5000
# Should return: {"message":"Kitchen Appliance Store API is running..."}
```

### Test Client:
- Open http://localhost:3000
- Should see homepage with products

### Test Admin:
- Open http://localhost:3001
- Should see admin login page
- Login with admin credentials
- Should see admin dashboard

---

## 🐛 Common Issues

### Port Already in Use:
```bash
# Kill process on port
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change port in package.json
```

### Can't Connect to Backend:
- Make sure backend is running on port 5000
- Check proxy settings in frontend/admin package.json

### Admin Can't Login:
- Verify user has `isAdmin: true`
- Check you're using admin credentials
- Clear browser localStorage

---

## 📂 Project Structure

```
kitchen-appliance-store/
│
├── backend/              # Port 5000
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── server.js
│
├── frontend/             # Port 3000
│   ├── src/
│   │   ├── pages/client/
│   │   └── components/
│   └── public/
│
└── admin/                # Port 3001
    ├── src/
    │   ├── pages/
    │   └── components/
    └── public/
```

---

## 🎯 What's Next?

1. ✅ All 3 apps running
2. ⏳ Configure SEO settings (Admin → SEO & AdSense)
3. ⏳ Add products (Admin → Products)
4. ⏳ Apply for Google AdSense
5. ⏳ Set up Google Analytics
6. ⏳ Start marketing

---

## 📚 Documentation

- **Complete Guide:** `/SEPARATION_GUIDE.md`
- **Main README:** `/README.md`
- **SEO Guide:** `/SEO_GUIDE.md`
- **Monetization:** `/MONETIZATION_GUIDE.md`

---

**All 3 apps are ready to go!** 🎉

**Happy coding!** 🚀
