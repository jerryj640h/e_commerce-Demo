const mongoose = require('mongoose');

const affiliateLinkSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  provider: {
    type: String,
    required: true,
    enum: ['Amazon', 'Walmart', 'eBay', 'AliExpress', 'Other']
  },
  affiliateUrl: {
    type: String,
    required: true
  },
  commission: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  enabled: {
    type: Boolean,
    default: true
  },
  clicks: {
    type: Number,
    default: 0
  },
  conversions: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('AffiliateLink', affiliateLinkSchema);
