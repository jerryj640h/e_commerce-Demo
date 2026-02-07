import React from 'react';
import GoogleAdsense from './GoogleAdsense';
import { useSiteSettings } from '../hooks/useSiteSettings';
import './Footer.css';

const Footer = () => {
  const { isAdEnabled, getAdSlot, adsensePublisherId } = useSiteSettings();

  return (
    <footer className="footer">
      {/* Footer Ad */}
      {isAdEnabled('footerAd') && (
        <div className="container">
          <GoogleAdsense
            adSlot={getAdSlot('footerAd').slotId}
            adFormat={getAdSlot('footerAd').format}
            publisherId={adsensePublisherId}
          />
        </div>
      )}
      
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Kitchen Appliances</h3>
            <p>Your one-stop shop for premium kitchen appliances</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="/shipping">Shipping Info</a></li>
              <li><a href="/returns">Returns</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/support">Support</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Email: support@kitchenappliances.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Kitchen Appliances Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
