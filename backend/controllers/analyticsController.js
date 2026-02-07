const Analytics = require('../models/Analytics');
const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get analytics dashboard data
// @route   GET /api/analytics/dashboard
// @access  Private/Admin
const getDashboardAnalytics = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    // Get analytics data
    const analyticsData = await Analytics.find({
      date: { $gte: startDate }
    }).sort({ date: 1 });
    
    // Get orders data
    const orders = await Order.find({
      createdAt: { $gte: startDate }
    });
    
    // Calculate metrics
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    // Get top products
    const productStats = {};
    orders.forEach(order => {
      order.orderItems.forEach(item => {
        const productId = item.product.toString();
        if (!productStats[productId]) {
          productStats[productId] = {
            product: productId,
            name: item.name,
            quantity: 0,
            revenue: 0
          };
        }
        productStats[productId].quantity += item.qty;
        productStats[productId].revenue += item.price * item.qty;
      });
    });
    
    const topProducts = Object.values(productStats)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);
    
    // Calculate daily metrics
    const dailyMetrics = analyticsData.map(day => ({
      date: day.date,
      pageViews: day.pageViews,
      revenue: day.revenue,
      transactions: day.transactions,
      conversionRate: day.conversionRate
    }));
    
    // Traffic sources
    const trafficSources = analyticsData.reduce((acc, day) => {
      Object.keys(day.sources).forEach(source => {
        acc[source] = (acc[source] || 0) + day.sources[source];
      });
      return acc;
    }, {});
    
    // Device breakdown
    const deviceBreakdown = analyticsData.reduce((acc, day) => {
      Object.keys(day.devices).forEach(device => {
        acc[device] = (acc[device] || 0) + day.devices[device];
      });
      return acc;
    }, {});
    
    res.json({
      summary: {
        totalOrders,
        totalRevenue,
        avgOrderValue,
        totalPageViews: analyticsData.reduce((sum, day) => sum + day.pageViews, 0),
        uniqueVisitors: analyticsData.reduce((sum, day) => sum + day.uniqueVisitors, 0)
      },
      topProducts,
      dailyMetrics,
      trafficSources,
      deviceBreakdown
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track page view
// @route   POST /api/analytics/pageview
// @access  Public
const trackPageView = async (req, res) => {
  try {
    const { page, source, device } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let analytics = await Analytics.findOne({ date: today });
    
    if (!analytics) {
      analytics = await Analytics.create({ date: today });
    }
    
    analytics.pageViews += 1;
    
    // Update source
    if (source && analytics.sources[source] !== undefined) {
      analytics.sources[source] += 1;
    }
    
    // Update device
    if (device && analytics.devices[device] !== undefined) {
      analytics.devices[device] += 1;
    }
    
    // Update top pages
    const pageIndex = analytics.topPages.findIndex(p => p.path === page);
    if (pageIndex > -1) {
      analytics.topPages[pageIndex].views += 1;
    } else {
      analytics.topPages.push({ path: page, views: 1 });
    }
    
    await analytics.save();
    res.json({ message: 'Page view tracked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AdSense performance
// @route   GET /api/analytics/adsense
// @access  Private/Admin
const getAdSenseAnalytics = async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    const analyticsData = await Analytics.find({
      date: { $gte: startDate }
    }).sort({ date: 1 });
    
    const adsenseMetrics = analyticsData.map(day => ({
      date: day.date,
      impressions: day.adsense.impressions,
      clicks: day.adsense.clicks,
      earnings: day.adsense.earnings,
      ctr: day.adsense.ctr,
      rpm: day.adsense.rpm
    }));
    
    const totalEarnings = analyticsData.reduce((sum, day) => sum + day.adsense.earnings, 0);
    const totalClicks = analyticsData.reduce((sum, day) => sum + day.adsense.clicks, 0);
    const totalImpressions = analyticsData.reduce((sum, day) => sum + day.adsense.impressions, 0);
    
    res.json({
      summary: {
        totalEarnings,
        totalClicks,
        totalImpressions,
        avgCTR: totalImpressions > 0 ? (totalClicks / totalImpressions * 100).toFixed(2) : 0,
        avgRPM: totalImpressions > 0 ? (totalEarnings / totalImpressions * 1000).toFixed(2) : 0
      },
      dailyMetrics: adsenseMetrics
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboardAnalytics,
  trackPageView,
  getAdSenseAnalytics
};
