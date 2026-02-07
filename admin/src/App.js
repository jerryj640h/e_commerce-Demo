import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Components
import AdminNavbar from './components/AdminNavbar';
import PrivateRoute from './components/PrivateRoute';

// Pages
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/AdminDashboard';
import Products from './pages/AdminProducts';
import ProductForm from './pages/AdminProductForm';
import Categories from './pages/AdminCategories';
import Orders from './pages/AdminOrders';
import Users from './pages/AdminUsers';
import SEOSettings from './pages/AdminSEO';
import Analytics from './pages/AdminAnalytics';

function App() {
  return (
    <>
      <div className="admin-app">
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protected Admin Routes */}
          <Route path="/*" element={
            <PrivateRoute>
              <AdminNavbar />
              <main style={{ minHeight: '80vh', paddingTop: '20px' }}>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/new" element={<ProductForm />} />
                  <Route path="/products/edit/:id" element={<ProductForm />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/seo" element={<SEOSettings />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </PrivateRoute>
          } />
        </Routes>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
