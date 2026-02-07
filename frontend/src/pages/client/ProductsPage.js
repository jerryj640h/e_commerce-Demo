import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import SEO from '../../components/SEO';
import GoogleAdsense from '../../components/GoogleAdsense';
import Breadcrumb from '../../components/Breadcrumb';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import './ProductsPage.css';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    category: searchParams.get('category') || '',
  });
  const { isAdEnabled, getAdSlot, adsensePublisherId } = useSiteSettings();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [filters]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.keyword) params.append('keyword', filters.keyword);
      if (filters.category) params.append('category', filters.category);

      const { data } = await axios.get(`/api/products?${params}`);
      setProducts(data.products);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get('/api/categories');
      setCategories(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(filters);
  };

  const handleCategoryFilter = (categoryId) => {
    const newFilters = { ...filters, category: categoryId };
    setFilters(newFilters);
    setSearchParams(newFilters);
  };

  const clearFilters = () => {
    setFilters({ keyword: '', category: '' });
    setSearchParams({});
  };

  if (loading) return <div className="loading">Loading...</div>;

  const breadcrumbs = [{ name: 'Products', url: '/products' }];

  return (
    <div className="products-page">
      <SEO
        title="Products"
        description="Browse our collection of premium kitchen appliances. Find blenders, coffee makers, toasters, microwaves, and air fryers."
        keywords="kitchen appliances, buy online, premium quality, home appliances"
      />
      
      <div className="container">
        <Breadcrumb items={breadcrumbs} />
        <h1 className="page-title">Our Products</h1>

        {/* Top Ad */}
        {isAdEnabled('productListingTop') && (
          <GoogleAdsense
            adSlot={getAdSlot('productListingTop').slotId}
            adFormat={getAdSlot('productListingTop').format}
            publisherId={adsensePublisherId}
          />
        )}

        {/* Search and Filters */}
        <div className="filters-section">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search products..."
              value={filters.keyword}
              onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
              className="search-input"
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>

          <div className="category-filters">
            <button
              className={`filter-btn ${!filters.category ? 'active' : ''}`}
              onClick={() => handleCategoryFilter('')}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                className={`filter-btn ${filters.category === category._id ? 'active' : ''}`}
                onClick={() => handleCategoryFilter(category._id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {(filters.keyword || filters.category) && (
            <button onClick={clearFilters} className="btn btn-outline">Clear Filters</button>
          )}
        </div>

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="no-products">
            <p>No products found</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product, index) => (
              <React.Fragment key={product._id}>
                <div className="product-card">
                <Link to={`/product/${product._id}`}>
                  <img src={`http://localhost:5000${product.image}`} alt={product.name} />
                </Link>
                <div className="product-info">
                  <Link to={`/product/${product._id}`}>
                    <h3>{product.name}</h3>
                  </Link>
                  <p className="product-brand">{product.brand}</p>
                  <div className="product-rating">
                    {'⭐'.repeat(Math.round(product.rating))} ({product.numReviews})
                  </div>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <Link to={`/product/${product._id}`} className="btn btn-primary btn-sm">View</Link>
                  </div>
                  {product.stock === 0 && <div className="out-of-stock">Out of Stock</div>}
                </div>
              </div>

              {/* In-feed Ad between products */}
              {isAdEnabled('betweenProducts') && 
               (index + 1) % getAdSlot('betweenProducts').frequency === 0 && 
               index !== products.length - 1 && (
                <div className="product-card ad-card">
                  <GoogleAdsense
                    adSlot={getAdSlot('betweenProducts').slotId}
                    adFormat={getAdSlot('betweenProducts').format}
                    publisherId={adsensePublisherId}
                  />
                </div>
              )}
            </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
