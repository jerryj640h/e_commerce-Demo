import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './OrderDetailPage.css';

const OrderDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.get(`/api/orders/${id}`, config);
      setOrder(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!order) return <div className="error">Order not found</div>;

  return (
    <div className="order-detail-page">
      <div className="container">
        <h1 className="page-title">Order Details</h1>

        <div className="order-detail-content">
          <div className="order-info">
            <div className="card">
              <h2>Order Information</h2>
              <p><strong>Order ID:</strong> {order._id}</p>
              <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              <p>
                <strong>Status:</strong>{' '}
                <span className={`status-badge ${order.orderStatus.toLowerCase()}`}>
                  {order.orderStatus}
                </span>
              </p>
            </div>

            <div className="card">
              <h2>Shipping Address</h2>
              <p><strong>{order.shippingAddress.name}</strong></p>
              <p>{order.shippingAddress.phone}</p>
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.zipCode}
              </p>
              <p>{order.shippingAddress.country}</p>
            </div>

            <div className="card">
              <h2>Payment Method</h2>
              <p>{order.paymentMethod}</p>
              <p>
                <strong>Payment Status:</strong>{' '}
                {order.isPaid ? (
                  <span className="paid">Paid at {new Date(order.paidAt).toLocaleString()}</span>
                ) : (
                  <span className="not-paid">Not Paid</span>
                )}
              </p>
            </div>

            <div className="card">
              <h2>Delivery Status</h2>
              <p>
                {order.isDelivered ? (
                  <span className="delivered">
                    Delivered at {new Date(order.deliveredAt).toLocaleString()}
                  </span>
                ) : (
                  <span className="not-delivered">Not Delivered</span>
                )}
              </p>
            </div>
          </div>

          <div className="order-summary">
            <div className="card">
              <h2>Order Items</h2>
              <div className="order-items">
                {order.orderItems.map((item, index) => (
                  <div key={index} className="order-item">
                    <img src={`http://localhost:5000${item.image}`} alt={item.name} />
                    <div className="item-details">
                      <p className="item-name">{item.name}</p>
                      <p className="item-qty">
                        {item.qty} x ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="item-total">${(item.qty * item.price).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Items:</span>
                  <span>${order.itemsPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>${order.shippingPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>${order.taxPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage;
