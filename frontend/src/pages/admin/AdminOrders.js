import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AdminOrders.css';

const AdminOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.get('/api/orders', config);
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (orderId, newStatus) => {
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.put(`/api/orders/${orderId}/status`, { orderStatus: newStatus }, config);
      toast.success('Order status updated successfully');
      fetchOrders();
      setShowModal(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update order status');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.delete(`/api/orders/${orderId}`, config);
        toast.success('Order deleted successfully');
        fetchOrders();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to delete order');
      }
    }
  };

  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-orders">
      <div className="container">
        <h1 className="page-title">Manage Orders</h1>

        <div className="card">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-8)}</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>${order.totalPrice.toFixed(2)}</td>
                  <td>
                    {order.isPaid ? (
                      <span className="badge paid">Paid</span>
                    ) : (
                      <span className="badge unpaid">Unpaid</span>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${order.orderStatus.toLowerCase()}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => viewOrderDetails(order)}
                        className="btn btn-primary btn-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {orders.length === 0 && (
            <div className="no-data">
              <p>No orders found</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details - #{selectedOrder._id.slice(-8)}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="order-section">
                <h3>Customer Information</h3>
                <p><strong>Name:</strong> {selectedOrder.shippingAddress.name}</p>
                <p><strong>Phone:</strong> {selectedOrder.shippingAddress.phone}</p>
                <p><strong>Email:</strong> {selectedOrder.user?.email || 'N/A'}</p>
              </div>

              <div className="order-section">
                <h3>Shipping Address</h3>
                <p>{selectedOrder.shippingAddress.street}</p>
                <p>
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}{' '}
                  {selectedOrder.shippingAddress.zipCode}
                </p>
                <p>{selectedOrder.shippingAddress.country}</p>
              </div>

              <div className="order-section">
                <h3>Order Items</h3>
                {selectedOrder.orderItems.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                    <div>
                      <p><strong>{item.name}</strong></p>
                      <p>
                        {item.qty} x ${item.price.toFixed(2)} = $
                        {(item.qty * item.price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-section">
                <h3>Order Summary</h3>
                <p>Items: ${selectedOrder.itemsPrice.toFixed(2)}</p>
                <p>Shipping: ${selectedOrder.shippingPrice.toFixed(2)}</p>
                <p>Tax: ${selectedOrder.taxPrice.toFixed(2)}</p>
                <p><strong>Total: ${selectedOrder.totalPrice.toFixed(2)}</strong></p>
              </div>

              <div className="order-section">
                <h3>Update Order Status</h3>
                <select
                  value={selectedOrder.orderStatus}
                  onChange={(e) => handleUpdateStatus(selectedOrder._id, e.target.value)}
                  className="form-control"
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
