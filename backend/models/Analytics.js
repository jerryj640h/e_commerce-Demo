const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  pageViews: {
    type: Number,
    default: 0
  },
  uniqueVisitors: {
    type: Number,
    default: 0
  },
  bounceRate: {
    type: Number,
    default: 0
  },
  avgSessionDuration: {
    type: Number,
    default: 0
  },
  
  // E-commerce metrics
  transactions: {
    type: Number,
    default: 0
  },
  revenue: {
    type: Number,
    default: 0
  },
  conversionRate: {
    type: Number,
    default: 0
  },
  
  // Traffic sources
  sources: {
    organic: { type: Number, default: 0 },
    direct: { type: Number, default: 0 },
    social: { type: Number, default: 0 },
    referral: { type: Number, default: 0 },
    email: { type: Number, default: 0 },
    paid: { type: Number, default: 0 }
  },
  
  // Top pages
  topPages: [{
    path: String,
    views: Number
  }],
  
  // Top products
  topProducts: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    views: Number,
    addToCart: Number,
    purchases: Number
  }],
  
  // Device breakdown
  devices: {
    mobile: { type: Number, default: 0 },
    desktop: { type: Number, default: 0 },
    tablet: { type: Number, default: 0 }
  },
  
  // AdSense metrics
  adsense: {
    impressions: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    earnings: { type: Number, default: 0 },
    ctr: { type: Number, default: 0 },
    rpm: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
analyticsSchema.index({ date: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);
