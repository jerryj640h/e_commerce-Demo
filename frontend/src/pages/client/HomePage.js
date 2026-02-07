import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import SEO from '../../components/SEO';
import GoogleAdsense from '../../components/GoogleAdsense';
import NewsletterSignup from '../../components/NewsletterSignup';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import './HomePage.css';

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdEnabled, getAdSlot, adsensePublisherId, seo } = useSiteSettings();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          axios.get('/api/products/featured'),
          axios.get('/api/categories')
        ]);
        setFeaturedProducts(productsRes.data);
        setCategories(categoriesRes.data);
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="home-page">
      <SEO
        title="Home"
        description={seo?.siteDescription}
        keywords={seo?.siteKeywords}
      />

      {/* Top Ad - Home Page */}
      {isAdEnabled('homePageTop') && (
        <GoogleAdsense
          adSlot={getAdSlot('homePageTop').slotId}
          adFormat={getAdSlot('homePageTop').format}
          publisherId={adsensePublisherId}
        />
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Premium Kitchen Appliances</h1>
            <p>Discover the best kitchen appliances for your home</p>
            <Link to="/products" className="btn btn-primary btn-lg">Shop Now</Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link key={category._id} to={`/products?category=${category._id}`} className="category-card">
                <div className="category-image">
                  {category.image ? (
                    <img src={`http://localhost:5000${category.image}`} alt={category.name} />
                  ) : (
                    <div className="category-placeholder">📦</div>
                  )}
                </div>
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product._id} className="product-card">
                <Link to={`/product/${product._id}`}>
                  <img src={`http://localhost:5000${product.image}`} alt={product.name} />
                </Link>
                <div className="product-info">
                  <Link to={`/product/${product._id}`}>
                    <h3>{product.name}</h3>
                  </Link>
                  <p className="product-brand">{product.brand}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <Link to={`/product/${product._id}`} className="btn btn-primary btn-sm">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="newsletter-section">
        <div className="container">
          <NewsletterSignup source="Homepage" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable shipping to your doorstep</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Cash on Delivery</h3>
              <p>Pay when you receive your order</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Shopping</h3>
              <p>100% secure and safe transactions</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎁</div>
              <h3>Quality Products</h3>
              <p>Only the best kitchen appliances</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
