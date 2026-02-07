const express = require('express');
const router = express.Router();
const {
  getDashboardAnalytics,
  trackPageView,
  getAdSenseAnalytics
} = require('../controllers/analyticsController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, admin, getDashboardAnalytics);
router.post('/pageview', trackPageView);
router.get('/adsense', protect, admin, getAdSenseAnalytics);

module.exports = router;
