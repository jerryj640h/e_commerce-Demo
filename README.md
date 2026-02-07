# Kitchen Appliance E-Commerce Store

A full-stack MERN (MongoDB, Express.js, React, Node.js) e-commerce application for kitchen appliances with admin panel and Cash on Delivery payment option.

## Features

### Client-Side Features
- 🏠 Home page with featured products and categories
- 🔍 Product browsing with search and category filters
- 📦 Product detail pages with reviews and ratings
- 🛒 Shopping cart functionality
- 💳 Checkout with Cash on Delivery payment
- 👤 User authentication (Login/Register)
- 📱 User profile management
- 📋 Order history and tracking
- ⭐ Product review system

### Admin Panel Features
- 📊 Dashboard with statistics
- ➕ Create, Read, Update, Delete (CRUD) operations for:
  - Products (with image upload)
  - Categories (with image upload)
  - Orders (with status management)
  - Users (with role management)
- 📈 Order management and status updates
- 🔐 Admin-only access control

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Context API** - State management
- **React Toastify** - Notifications

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

## Installation & Setup

### 1. Clone or Navigate to the Project
```bash
cd kitchen-appliance-store
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with your MongoDB connection string:
# MONGODB_URI=mongodb+srv://Admin:653690@cluster0.zfujieu.mongodb.net/?appName=Cluster0
# JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
# PORT=5000

# Start the backend server
npm run dev
# or
npm start
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd kitchen-appliance-store/frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend application will run on `http://localhost:3000`

## Default Admin Account

To access the admin panel, you need to create an admin user. Here's how:

### Option 1: Create Admin via MongoDB
1. Register a new user through the application
2. Go to MongoDB Atlas
3. Find the user in the `users` collection
4. Change `isAdmin` field to `true`

### Option 2: Create Admin via API (using Postman or similar)
After registering, update the user:
```
PUT http://localhost:5000/api/users/{userId}
Headers: Authorization: Bearer {your_token}
Body: { "isAdmin": true }
```

## Project Structure

```
kitchen-appliance-store/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/              # Route controllers
│   │   ├── authController.js
│   │   ├── categoryController.js
│   │   ├── orderController.js
│   │   ├── productController.js
│   │   └── userController.js
│   ├── middleware/               # Custom middleware
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/                   # Mongoose models
│   │   ├── Category.js
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/                   # API routes
│   │   ├── authRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   └── userRoutes.js
│   ├── uploads/                  # Image uploads directory
│   ├── .env                      # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/           # Reusable components
    │   │   ├── AdminRoute.js
    │   │   ├── Footer.js
    │   │   ├── Navbar.js
    │   │   └── PrivateRoute.js
    │   ├── context/              # React Context
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   ├── pages/
    │   │   ├── admin/            # Admin pages
    │   │   │   ├── AdminDashboard.js
    │   │   │   ├── AdminProducts.js
    │   │   │   ├── AdminProductForm.js
    │   │   │   ├── AdminCategories.js
    │   │   │   ├── AdminOrders.js
    │   │   │   └── AdminUsers.js
    │   │   └── client/           # Client pages
    │   │       ├── HomePage.js
    │   │       ├── ProductsPage.js
    │   │       ├── ProductDetailPage.js
    │   │       ├── CartPage.js
    │   │       ├── CheckoutPage.js
    │   │       ├── OrderSuccessPage.js
    │   │       ├── MyOrdersPage.js
    │   │       ├── OrderDetailPage.js
    │   │       ├── LoginPage.js
    │   │       ├── RegisterPage.js
    │   │       └── ProfilePage.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .gitignore
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)
- `PUT /api/auth/profile` - Update user profile (Protected)

### Products
- `GET /api/products` - Get all products (with pagination, search, filter)
- `GET /api/products/featured` - Get featured products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `POST /api/products/:id/reviews` - Add product review (Protected)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get single category
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/myorders` - Get user orders (Protected)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/pay` - Update order to paid (Protected)
- `DELETE /api/orders/:id` - Delete order (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID (Admin)
- `PUT /api/users/:id` - Update user (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)

## Usage Guide

### For Customers

1. **Browse Products**
   - Visit the home page to see featured products
   - Use the Products page to browse all items
   - Filter by category or search for specific products

2. **Add to Cart**
   - Click on a product to view details
   - Select quantity and add to cart
   - View cart and update quantities as needed

3. **Checkout**
   - Register or login to your account
   - Proceed to checkout from cart
   - Fill in shipping address
   - Place order with Cash on Delivery

4. **Track Orders**
   - View order history in "My Orders"
   - Track order status and details

### For Admins

1. **Access Admin Panel**
   - Login with admin credentials
   - Click "Admin" in navigation

2. **Manage Products**
   - Add new products with images
   - Edit existing products
   - Delete products
   - Mark products as featured

3. **Manage Categories**
   - Create product categories
   - Edit category details
   - Delete unused categories

4. **Manage Orders**
   - View all customer orders
   - Update order status (Pending → Processing → Shipped → Delivered)
   - View order details
   - Delete orders if needed

5. **Manage Users**
   - View all registered users
   - Promote users to admin
   - Delete user accounts

## Payment Method

Currently, the application supports **Cash on Delivery (COD)** only. Customers pay when they receive their order.

## Features to Add (Future Enhancements)

- 🔐 Additional payment gateways (Stripe, PayPal)
- 📧 Email notifications
- 🔔 Real-time order updates
- 📊 Advanced analytics dashboard
- 🎨 Product variants (size, color)
- 💬 Live chat support
- 📱 Mobile app version
- 🌍 Multi-language support

## Troubleshooting

### Backend Issues
- **MongoDB Connection Error**: Check your MongoDB connection string in `.env`
- **Port Already in Use**: Change PORT in `.env` file
- **Upload Directory Error**: Ensure `uploads` folder exists in backend

### Frontend Issues
- **Proxy Error**: Ensure backend is running on port 5000
- **Images Not Loading**: Check if backend server is running and images are uploaded

## Security Notes

- Change the `JWT_SECRET` in production
- Never commit `.env` file to version control
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add HTTPS in production

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please create an issue in the repository.

---

**Happy Coding! 🚀**
