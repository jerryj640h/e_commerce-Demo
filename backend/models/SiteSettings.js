const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema({
  // SEO Settings
  seo: {
    siteTitle: {
      type: String,
      default: 'Kitchen Appliance Store - Premium Kitchen Appliances Online'
    },
    siteDescription: {
      type: String,
      default: 'Shop premium kitchen appliances including blenders, coffee makers, toasters, microwaves, and air fryers. Fast delivery with cash on delivery option.'
    },
    siteKeywords: {
      type: String,
      default: 'kitchen appliances, blenders, coffee makers, toasters, microwaves, air fryers, buy kitchen appliances online'
    },
    siteLogo: {
      type: String,
      default: '/logo.png'
    },
    siteUrl: {
      type: String,
      default: 'https://yourdomain.com'
    },
    ogImage: {
      type: String,
      default: '/og-image.jpg'
    },
    twitterHandle: {
      type: String,
      default: '@kitchenappliances'
    },
    googleAnalyticsId: {
      type: String,
      default: ''
    },
    googleSiteVerification: {
      type: String,
      default: ''
    },
    googleTagManagerId: {
      type: String,
      default: ''
    }
  },

  // Google AdSense Settings
  adsense: {
    enabled: {
      type: Boolean,
      default: false
    },
    publisherId: {
      type: String,
      default: ''
    },
    adSlots: {
      homePageTop: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'auto' }
      },
      homePageSidebar: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'rectangle' }
      },
      productListingTop: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'horizontal' }
      },
      productDetailSidebar: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'vertical' }
      },
      betweenProducts: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'auto' },
        frequency: { type: Number, default: 4 } // Show ad every 4 products
      },
      footerAd: {
        enabled: { type: Boolean, default: false },
        slotId: { type: String, default: '' },
        format: { type: String, default: 'horizontal' }
      }
    }
  },

  // Social Media Links
  socialMedia: {
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    pinterest: { type: String, default: '' },
    youtube: { type: String, default: '' }
  },

  // Business Information
  businessInfo: {
    companyName: { type: String, default: 'Kitchen Appliance Store' },
    email: { type: String, default: 'support@kitchenappliances.com' },
    phone: { type: String, default: '(123) 456-7890' },
    address: { type: String, default: '123 Main St, City, State 12345' }
  },

  // Updated timestamp
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('SiteSettings', siteSettingsSchema);
