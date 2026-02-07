import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import SEO from '../../components/SEO';
import GoogleAdsense from '../../components/GoogleAdsense';
import Breadcrumb from '../../components/Breadcrumb';
import ShareButtons from '../../components/ShareButtons';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const { isAdEnabled, getAdSlot, adsensePublisherId } = useSiteSettings();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`/api/products/${id}`);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      toast.error('Product not found');
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
    toast.success('Added to cart!');
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to write a review');
      navigate('/login');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.post(`/api/products/${id}/reviews`, { rating, comment }, config);
      toast.success('Review submitted!');
      setComment('');
      setRating(5);
      fetchProduct();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="error">Product not found</div>;

  const breadcrumbs = [
    { name: 'Products', url: '/products' },
    { name: product.category?.name || 'Category', url: `/products?category=${product.category?._id}` },
    { name: product.name, url: `/product/${product._id}` }
  ];

  return (
    <div className="product-detail-page">
      <SEO
        title={product.name}
        description={product.description}
        keywords={`${product.name}, ${product.brand}, ${product.category?.name}, kitchen appliance`}
        image={`http://localhost:5000${product.image}`}
        type="product"
        product={product}
        breadcrumbs={breadcrumbs}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
        
        <div className="product-detail">
          <div className="product-image-section">
            <img src={`http://localhost:5000${product.image}`} alt={product.name} />
          </div>

          <div className="product-info-section">
            <h1>{product.name}</h1>
            
            {/* Sidebar Ad */}
            {isAdEnabled('productDetailSidebar') && (
              <GoogleAdsense
                adSlot={getAdSlot('productDetailSidebar').slotId}
                adFormat={getAdSlot('productDetailSidebar').format}
                publisherId={adsensePublisherId}
              />
            )}
            <div className="product-rating">
              {'⭐'.repeat(Math.round(product.rating))} ({product.numReviews} reviews)
            </div>
            <p className="product-brand">Brand: {product.brand}</p>
            <p className="product-category">Category: {product.category?.name}</p>
            <h2 className="product-price">${product.price.toFixed(2)}</h2>

            <p className="product-description">{product.description}</p>

            <div className="product-stock">
              {product.stock > 0 ? (
                <span className="in-stock">In Stock ({product.stock} available)</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>

            {product.stock > 0 && (
              <div className="product-actions">
                <div className="qty-selector">
                  <label>Quantity:</label>
                  <select value={qty} onChange={(e) => setQty(Number(e.target.value))}>
                    {[...Array(Math.min(product.stock, 10)).keys()].map((x) => (
                      <option key={x + 1} value={x + 1}>
                        {x + 1}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="action-buttons">
                  <button onClick={handleAddToCart} className="btn btn-secondary">
                    Add to Cart
                  </button>
                  <button onClick={handleBuyNow} className="btn btn-primary">
                    Buy Now
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Social Sharing */}
        <ShareButtons 
          url={window.location.href}
          title={product.name}
          description={product.description}
        />

        {/* Reviews Section */}
        <div className="reviews-section">
          <h2>Customer Reviews</h2>

          <div className="review-form card">
            <h3>Write a Review</h3>
            <form onSubmit={handleSubmitReview}>
              <div className="form-group">
                <label>Rating:</label>
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="form-control">
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Terrible</option>
                </select>
              </div>
              <div className="form-group">
                <label>Comment:</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="form-control"
                  rows="4"
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Submit Review</button>
            </form>
          </div>

          <div className="reviews-list">
            {product.reviews.length === 0 ? (
              <p>No reviews yet</p>
            ) : (
              product.reviews.map((review) => (
                <div key={review._id} className="review-item card">
                  <div className="review-header">
                    <strong>{review.name}</strong>
                    <div className="review-rating">{'⭐'.repeat(review.rating)}</div>
                  </div>
                  <p>{review.comment}</p>
                  <small>{new Date(review.createdAt).toLocaleDateString()}</small>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
