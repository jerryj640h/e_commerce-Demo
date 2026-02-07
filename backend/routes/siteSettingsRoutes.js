const express = require('express');
const router = express.Router();
const {
  getSiteSettings,
  updateSiteSettings,
  getSitemapData
} = require('../controllers/siteSettingsController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getSiteSettings).put(protect, admin, updateSiteSettings);
router.get('/sitemap', getSitemapData);

module.exports = router;
