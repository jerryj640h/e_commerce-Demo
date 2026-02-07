# 3-App Architecture Guide

## 🏗️ Your Project Structure

Your Kitchen Appliance Store is now separated into **3 independent applications**:

```
kitchen-appliance-store/
├── backend/          # API Server (Port 5000)
├── frontend/         # Client Store (Port 3000)
└── admin/            # Admin Panel (Port 3001)
```

---

## 🚀 How to Run

### 1. Backend API (Port 5000)

```bash
cd kitchen-appliance-store/backend
npm install  # First time only
npm run dev
```

**Access:** http://localhost:5000
**Purpose:** REST API for both frontend and admin

---

### 2. Client Frontend (Port 3000)

```bash
cd kitchen-appliance-store/frontend
npm install  # First time only
npm start
```

**Access:** http://localhost:3000
**Purpose:** Customer-facing e-commerce store

**Features:**
- Product browsing
- Shopping cart
- Checkout
- User accounts
- Order tracking

---

### 3. Admin Panel (Port 3001)

```bash
cd kitchen-appliance-store/admin
npm install  # First time only
npm start
```

**Access:** http://localhost:3001
**Purpose:** Admin management panel

**Features:**
- Dashboard
- Product management
- Order management
- User management
- Analytics
- SEO & AdSense settings

---

## 📂 Complete Architecture

### Backend (Port 5000)
```
backend/
├── models/           # Database models
├── controllers/      # Business logic
├── routes/           # API endpoints
├── middleware/       # Auth & upload
└── server.js         # Express server
```

**API Endpoints:**
- `/api/auth/*` - Authentication
- `/api/products/*` - Products
- `/api/categories/*` - Categories
- `/api/orders/*` - Orders
- `/api/users/*` - Users
- `/api/settings/*` - Site settings
- `/api/analytics/*` - Analytics
- `/api/blog/*` - Blog posts
- `/api/newsletter/*` - Newsletter

---

### Frontend (Port 3000)
```
frontend/
├── src/
│   ├── components/   # Shared components
│   ├── pages/
│   │   └── client/   # Customer pages only
│   ├── context/      # Auth & Cart
│   └── hooks/        # Custom hooks
└── public/
```

**Pages:**
- Home
- Products
- Product Detail
- Cart
- Checkout
- Orders
- Profile
- Login/Register

---

### Admin (Port 3001)
```
admin/
├── src/
│   ├── components/   # Admin components
│   │   ├── AdminNavbar.js
│   │   └── PrivateRoute.js
│   ├── pages/        # Admin pages only
│   │   ├── AdminDashboard.js
│   │   ├── AdminProducts.js
│   │   ├── AdminOrders.js
│   │   ├── AdminUsers.js
│   │   ├── AdminAnalytics.js
│   │   ├── AdminSEO.js
│   │   └── LoginPage.js
│   ├── context/      # Admin Auth
│   └── hooks/        # Site settings
└── public/
```

**Pages:**
- Login (admin only)
- Dashboard
- Products Management
- Categories Management
- Orders Management
- Users Management
- Analytics
- SEO & AdSense Settings

---

## 🔐 Authentication

### Client Frontend:
- Uses `localStorage.getItem('userInfo')`
- Regular users and admins can login
- Admin button links to admin panel (port 3001)

### Admin Panel:
- Uses `localStorage.getItem('adminInfo')`
- **Only admin users can login**
- Validates `isAdmin === true`
- Separate authentication from client

---

## 🔄 Data Flow

```
┌─────────────┐
│   Backend   │ ←────┐
│  (Port 5000)│      │
└─────────────┘      │
       ↑             │
       │             │
       ├─────────────┼─────────────┐
       │             │             │
       ↓             ↓             ↓
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│  Frontend   │ │    Admin    │ │   Mobile    │
│ (Port 3000) │ │ (Port 3001) │ │    (Future) │
└─────────────┘ └─────────────┘ └─────────────┘
```

---

## ⚙️ Configuration

### Backend `.env`:
```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret
PORT=5000
```

### Frontend `package.json`:
```json
{
  "proxy": "http://localhost:5000"
}
```

### Admin `package.json`:
```json
{
  "proxy": "http://localhost:5000",
  "scripts": {
    "start": "PORT=3001 react-scripts start"
  }
}
```

---

## 🌐 URLs Summary

| Application | Development URL | Production URL |
|------------|----------------|----------------|
| Backend API | http://localhost:5000 | https://api.yourdomain.com |
| Client Store | http://localhost:3000 | https://yourdomain.com |
| Admin Panel | http://localhost:3001 | https://admin.yourdomain.com |

---

## 🚢 Deployment

### Option 1: Single Server
```
Server (e.g., DigitalOcean)
├── Backend → Port 5000
├── Frontend → Port 3000 (or serve static build)
└── Admin → Port 3001 (or serve static build)
```

### Option 2: Separate Services
```
Backend → Heroku/Railway
Frontend → Vercel/Netlify
Admin → Vercel/Netlify (different subdomain)
```

### Option 3: Docker
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
  
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
  
  admin:
    build: ./admin
    ports:
      - "3001:3001"
```

---

## 📝 Development Workflow

### Starting Development:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm start

# Terminal 3 - Admin
cd admin && npm start
```

### Building for Production:
```bash
# Backend
cd backend
npm install --production

# Frontend
cd frontend
npm run build

# Admin
cd admin
npm run build
```

---

## 🔧 Common Tasks

### Add New Admin Feature:
1. Create page in `admin/src/pages/`
2. Add route in `admin/src/App.js`
3. Add menu item in `admin/src/components/AdminNavbar.js`

### Add New Client Feature:
1. Create page in `frontend/src/pages/client/`
2. Add route in `frontend/src/App.js`
3. Add menu item in `frontend/src/components/Navbar.js`

### Add New API Endpoint:
1. Create controller in `backend/controllers/`
2. Create route in `backend/routes/`
3. Register route in `backend/server.js`

---

## ✅ Benefits of This Architecture

### 1. **Separation of Concerns**
- Client and admin are completely independent
- Different routing, different auth storage
- No route conflicts

### 2. **Security**
- Admin panel on separate port
- Easy to restrict admin access
- Different authentication logic

### 3. **Scalability**
- Deploy each app independently
- Scale frontend and admin separately
- Update one without affecting others

### 4. **Performance**
- Smaller bundle sizes
- Faster load times
- Only load what's needed

### 5. **Development**
- Work on admin without affecting client
- Different teams can work independently
- Easier testing

### 6. **Deployment Flexibility**
- Deploy to different services
- Use different domains/subdomains
- Different update schedules

---

## 🐛 Troubleshooting

### Port Already in Use:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Change port in package.json:
"start": "PORT=3002 react-scripts start"
```

### CORS Issues:
- Make sure backend has CORS enabled
- Check proxy settings in frontend/admin

### Admin Can't Login:
- Ensure user has `isAdmin: true` in database
- Check browser console for errors
- Verify backend is running

### Frontend Can't Connect to Backend:
- Verify backend is running on port 5000
- Check proxy setting in package.json
- Clear browser cache

---

## 📊 Monitoring

### Development:
- Backend logs: Terminal running `npm run dev`
- Frontend logs: Browser console (F12)
- Admin logs: Browser console (F12)

### Production:
- Backend: Use PM2, Forever, or Docker logs
- Frontend: Use Vercel/Netlify logs
- Admin: Use Vercel/Netlify logs

---

## 🔗 Quick Links

**Development:**
- Client: http://localhost:3000
- Admin: http://localhost:3001
- API: http://localhost:5000/api

**Admin Login:**
- After seeding: admin@example.com / admin123
- URL: http://localhost:3001/login

**Documentation:**
- Main README: `/README.md`
- SEO Guide: `/SEO_GUIDE.md`
- Monetization: `/MONETIZATION_GUIDE.md`

---

## 🎯 Next Steps

1. ✅ Run all 3 applications
2. ✅ Test admin login
3. ✅ Test client features
4. ✅ Verify API connections
5. ⏳ Deploy to production
6. ⏳ Set up custom domains
7. ⏳ Configure SSL certificates

---

**Your 3-app architecture is ready!** 🎉

Each app runs independently, scales separately, and can be deployed anywhere!
