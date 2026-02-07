import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './NewsletterSignup.css';

const NewsletterSignup = ({ source = 'Homepage', inline = false }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post('/api/newsletter/subscribe', { email, name, source });
      toast.success('Successfully subscribed! Check your email for confirmation.');
      setEmail('');
      setName('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Subscription failed');
    } finally {
      setLoading(false);
    }
  };

  if (inline) {
    return (
      <form onSubmit={handleSubmit} className="newsletter-inline">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="newsletter-input"
        />
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Subscribing...' : 'Subscribe'}
        </button>
      </form>
    );
  }

  return (
    <div className="newsletter-signup card">
      <h3>📧 Subscribe to Our Newsletter</h3>
      <p>Get exclusive deals, kitchen tips, and product updates!</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Your Name (Optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            placeholder="Your Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="form-control"
          />
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary btn-block">
          {loading ? 'Subscribing...' : 'Subscribe Now'}
        </button>
        <small className="newsletter-note">We respect your privacy. Unsubscribe anytime.</small>
      </form>
    </div>
  );
};

export default NewsletterSignup;
