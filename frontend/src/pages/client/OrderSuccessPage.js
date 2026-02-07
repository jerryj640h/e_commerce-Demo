import React from 'react';
import { Link, useParams } from 'react-router-dom';
import './OrderSuccessPage.css';

const OrderSuccessPage = () => {
  const { id } = useParams();

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-card card">
          <div className="success-icon">✅</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your order. Your order has been received and is being processed.</p>
          <div className="order-id">
            <strong>Order ID:</strong> {id}
          </div>
          <p className="payment-info">
            💰 Payment Method: <strong>Cash on Delivery</strong>
          </p>
          <p className="delivery-note">
            Please keep the exact amount ready when our delivery partner arrives.
          </p>
          <div className="action-buttons">
            <Link to={`/order/${id}`} className="btn btn-primary">
              View Order Details
            </Link>
            <Link to="/products" className="btn btn-outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
