import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const [ordersRes, productsRes, usersRes] = await Promise.all([
        axios.get('/api/orders', config),
        axios.get('/api/products'),
        axios.get('/api/users', config),
      ]);

      const orders = ordersRes.data;
      const totalRevenue = orders.reduce((acc, order) => acc + order.totalPrice, 0);

      setStats({
        totalOrders: orders.length,
        totalProducts: productsRes.data.total || productsRes.data.products.length,
        totalUsers: usersRes.data.length,
        totalRevenue,
      });

      setRecentOrders(orders.slice(0, 5));
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-icon orders">📦</div>
            <div className="stat-info">
              <h3>Total Orders</h3>
              <p className="stat-value">{stats.totalOrders}</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon products">📱</div>
            <div className="stat-info">
              <h3>Total Products</h3>
              <p className="stat-value">{stats.totalProducts}</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon users">👥</div>
            <div className="stat-info">
              <h3>Total Users</h3>
              <p className="stat-value">{stats.totalUsers}</p>
            </div>
          </div>

          <div className="stat-card card">
            <div className="stat-icon revenue">💰</div>
            <div className="stat-info">
              <h3>Total Revenue</h3>
              <p className="stat-value">${stats.totalRevenue.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="admin-actions">
          <Link to="/admin/products" className="action-btn card">
            <span className="action-icon">📦</span>
            <h3>Manage Products</h3>
            <p>Add, edit, or delete products</p>
          </Link>

          <Link to="/admin/categories" className="action-btn card">
            <span className="action-icon">📂</span>
            <h3>Manage Categories</h3>
            <p>Organize product categories</p>
          </Link>

          <Link to="/admin/orders" className="action-btn card">
            <span className="action-icon">🛍️</span>
            <h3>Manage Orders</h3>
            <p>View and update order status</p>
          </Link>

          <Link to="/admin/users" className="action-btn card">
            <span className="action-icon">👤</span>
            <h3>Manage Users</h3>
            <p>View and manage users</p>
          </Link>

          <Link to="/admin/seo" className="action-btn card">
            <span className="action-icon">🔍</span>
            <h3>SEO & AdSense</h3>
            <p>Configure SEO and manage ads</p>
          </Link>

          <Link to="/admin/analytics" className="action-btn card">
            <span className="action-icon">📊</span>
            <h3>Analytics</h3>
            <p>View traffic and sales analytics</p>
          </Link>
        </div>

        <div className="recent-orders card">
          <h2>Recent Orders</h2>
          {recentOrders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-8)}</td>
                    <td>{order.user?.name || 'N/A'}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>${order.totalPrice.toFixed(2)}</td>
                    <td>
                      <span className={`status-badge ${order.orderStatus.toLowerCase()}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                    <td>
                      <Link to={`/admin/orders`} className="btn btn-primary btn-sm">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
