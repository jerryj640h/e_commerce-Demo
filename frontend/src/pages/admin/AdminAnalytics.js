import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './AdminAnalytics.css';

const AdminAnalytics = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [adsenseAnalytics, setAdsenseAnalytics] = useState(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [days]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const [dashboardRes, adsenseRes] = await Promise.all([
        axios.get(`/api/analytics/dashboard?days=${days}`, config),
        axios.get(`/api/analytics/adsense?days=${days}`, config)
      ]);

      setAnalytics(dashboardRes.data);
      setAdsenseAnalytics(adsenseRes.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;

  return (
    <div className="admin-analytics">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Analytics Dashboard</h1>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="period-select">
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>
        </div>

        {/* Summary Cards */}
        <div className="analytics-summary">
          <div className="summary-card card">
            <div className="summary-icon">📊</div>
            <div className="summary-info">
              <h3>Page Views</h3>
              <p className="summary-value">{analytics?.summary?.totalPageViews?.toLocaleString() || 0}</p>
              <small>Total page views</small>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon">👥</div>
            <div className="summary-info">
              <h3>Unique Visitors</h3>
              <p className="summary-value">{analytics?.summary?.uniqueVisitors?.toLocaleString() || 0}</p>
              <small>Unique visitors</small>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon">🛒</div>
            <div className="summary-info">
              <h3>Orders</h3>
              <p className="summary-value">{analytics?.summary?.totalOrders?.toLocaleString() || 0}</p>
              <small>Total orders</small>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon">💰</div>
            <div className="summary-info">
              <h3>Revenue</h3>
              <p className="summary-value">${analytics?.summary?.totalRevenue?.toFixed(2) || 0}</p>
              <small>Total revenue</small>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon">💵</div>
            <div className="summary-info">
              <h3>Avg Order Value</h3>
              <p className="summary-value">${analytics?.summary?.avgOrderValue?.toFixed(2) || 0}</p>
              <small>Average order value</small>
            </div>
          </div>

          <div className="summary-card card">
            <div className="summary-icon">💸</div>
            <div className="summary-info">
              <h3>AdSense Earnings</h3>
              <p className="summary-value">${adsenseAnalytics?.summary?.totalEarnings?.toFixed(2) || 0}</p>
              <small>Total AdSense earnings</small>
            </div>
          </div>
        </div>

        {/* Traffic Sources */}
        <div className="analytics-section">
          <div className="card">
            <h2>Traffic Sources</h2>
            <div className="traffic-sources">
              {analytics?.trafficSources && Object.entries(analytics.trafficSources).map(([source, count]) => (
                <div key={source} className="traffic-item">
                  <div className="traffic-label">
                    <span className="traffic-dot" style={{ background: getSourceColor(source) }}></span>
                    <span className="traffic-name">{source}</span>
                  </div>
                  <span className="traffic-count">{count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h2>Device Breakdown</h2>
            <div className="device-breakdown">
              {analytics?.deviceBreakdown && Object.entries(analytics.deviceBreakdown).map(([device, count]) => (
                <div key={device} className="device-item">
                  <div className="device-icon">{getDeviceIcon(device)}</div>
                  <div className="device-info">
                    <p className="device-name">{device}</p>
                    <p className="device-count">{count.toLocaleString()} visits</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="card">
          <h2>Top Selling Products</h2>
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity Sold</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {analytics?.topProducts?.slice(0, 10).map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AdSense Performance */}
        <div className="card">
          <h2>AdSense Performance</h2>
          <div className="adsense-metrics">
            <div className="metric">
              <span className="metric-label">Impressions</span>
              <span className="metric-value">{adsenseAnalytics?.summary?.totalImpressions?.toLocaleString() || 0}</span>
            </div>
            <div className="metric">
              <span className="metric-label">Clicks</span>
              <span className="metric-value">{adsenseAnalytics?.summary?.totalClicks?.toLocaleString() || 0}</span>
            </div>
            <div className="metric">
              <span className="metric-label">CTR</span>
              <span className="metric-value">{adsenseAnalytics?.summary?.avgCTR || 0}%</span>
            </div>
            <div className="metric">
              <span className="metric-label">RPM</span>
              <span className="metric-value">${adsenseAnalytics?.summary?.avgRPM || 0}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const getSourceColor = (source) => {
  const colors = {
    organic: '#10b981',
    direct: '#3b82f6',
    social: '#8b5cf6',
    referral: '#f59e0b',
    email: '#ef4444',
    paid: '#ec4899'
  };
  return colors[source] || '#6b7280';
};

const getDeviceIcon = (device) => {
  const icons = {
    mobile: '📱',
    desktop: '💻',
    tablet: '📱'
  };
  return icons[device] || '📱';
};

export default AdminAnalytics;
