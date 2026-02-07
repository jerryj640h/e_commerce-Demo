const express = require('express');
const router = express.Router();
const {
  getProductAffiliateLinks,
  trackAffiliateClick,
  getAllAffiliateLinks,
  createAffiliateLink,
  updateAffiliateLink,
  deleteAffiliateLink
} = require('../controllers/affiliateController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getAllAffiliateLinks).post(protect, admin, createAffiliateLink);
router.get('/product/:productId', getProductAffiliateLinks);
router.post('/:id/click', trackAffiliateClick);
router.route('/:id').put(protect, admin, updateAffiliateLink).delete(protect, admin, deleteAffiliateLink);

module.exports = router;
