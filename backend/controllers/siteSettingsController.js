const SiteSettings = require('../models/SiteSettings');

// @desc    Get site settings
// @route   GET /api/settings
// @access  Public
const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    
    // Create default settings if none exist
    if (!settings) {
      settings = await SiteSettings.create({});
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update site settings
// @route   PUT /api/settings
// @access  Private/Admin
const updateSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    
    if (!settings) {
      settings = await SiteSettings.create(req.body);
    } else {
      // Deep merge the settings
      if (req.body.seo) {
        settings.seo = { ...settings.seo, ...req.body.seo };
      }
      if (req.body.adsense) {
        settings.adsense = { ...settings.adsense, ...req.body.adsense };
        if (req.body.adsense.adSlots) {
          settings.adsense.adSlots = { ...settings.adsense.adSlots, ...req.body.adsense.adSlots };
        }
      }
      if (req.body.socialMedia) {
        settings.socialMedia = { ...settings.socialMedia, ...req.body.socialMedia };
      }
      if (req.body.businessInfo) {
        settings.businessInfo = { ...settings.businessInfo, ...req.body.businessInfo };
      }
      
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate sitemap data
// @route   GET /api/settings/sitemap
// @access  Public
const getSitemapData = async (req, res) => {
  try {
    const Product = require('../models/Product');
    const Category = require('../models/Category');
    
    const [products, categories, settings] = await Promise.all([
      Product.find().select('_id updatedAt'),
      Category.find().select('_id updatedAt'),
      SiteSettings.findOne()
    ]);
    
    const siteUrl = settings?.seo?.siteUrl || 'https://yourdomain.com';
    
    const urls = [
      {
        loc: siteUrl,
        changefreq: 'daily',
        priority: 1.0,
        lastmod: new Date().toISOString()
      },
      {
        loc: `${siteUrl}/products`,
        changefreq: 'daily',
        priority: 0.9,
        lastmod: new Date().toISOString()
      }
    ];
    
    // Add product URLs
    products.forEach(product => {
      urls.push({
        loc: `${siteUrl}/product/${product._id}`,
        changefreq: 'weekly',
        priority: 0.8,
        lastmod: product.updatedAt.toISOString()
      });
    });
    
    // Add category URLs
    categories.forEach(category => {
      urls.push({
        loc: `${siteUrl}/products?category=${category._id}`,
        changefreq: 'weekly',
        priority: 0.7,
        lastmod: category.updatedAt.toISOString()
      });
    });
    
    res.json({ urls });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSiteSettings,
  updateSiteSettings,
  getSitemapData
};
