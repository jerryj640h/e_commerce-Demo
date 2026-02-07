const AffiliateLink = require('../models/AffiliateLink');

// @desc    Get affiliate links for a product
// @route   GET /api/affiliate/product/:productId
// @access  Public
const getProductAffiliateLinks = async (req, res) => {
  try {
    const links = await AffiliateLink.find({ 
      product: req.params.productId,
      enabled: true 
    });
    res.json(links);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Track affiliate click
// @route   POST /api/affiliate/:id/click
// @access  Public
const trackAffiliateClick = async (req, res) => {
  try {
    const link = await AffiliateLink.findById(req.params.id);
    
    if (link) {
      link.clicks += 1;
      await link.save();
      res.json({ redirectUrl: link.affiliateUrl });
    } else {
      res.status(404).json({ message: 'Affiliate link not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all affiliate links
// @route   GET /api/affiliate
// @access  Private/Admin
const getAllAffiliateLinks = async (req, res) => {
  try {
    const links = await AffiliateLink.find().populate('product', 'name image');
    res.json(links);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create affiliate link
// @route   POST /api/affiliate
// @access  Private/Admin
const createAffiliateLink = async (req, res) => {
  try {
    const { product, provider, affiliateUrl, commission } = req.body;
    
    const link = await AffiliateLink.create({
      product,
      provider,
      affiliateUrl,
      commission
    });
    
    res.status(201).json(link);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update affiliate link
// @route   PUT /api/affiliate/:id
// @access  Private/Admin
const updateAffiliateLink = async (req, res) => {
  try {
    const link = await AffiliateLink.findById(req.params.id);
    
    if (link) {
      link.provider = req.body.provider || link.provider;
      link.affiliateUrl = req.body.affiliateUrl || link.affiliateUrl;
      link.commission = req.body.commission !== undefined ? req.body.commission : link.commission;
      link.enabled = req.body.enabled !== undefined ? req.body.enabled : link.enabled;
      
      const updatedLink = await link.save();
      res.json(updatedLink);
    } else {
      res.status(404).json({ message: 'Affiliate link not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete affiliate link
// @route   DELETE /api/affiliate/:id
// @access  Private/Admin
const deleteAffiliateLink = async (req, res) => {
  try {
    const link = await AffiliateLink.findById(req.params.id);
    
    if (link) {
      await link.deleteOne();
      res.json({ message: 'Affiliate link removed' });
    } else {
      res.status(404).json({ message: 'Affiliate link not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProductAffiliateLinks,
  trackAffiliateClick,
  getAllAffiliateLinks,
  createAffiliateLink,
  updateAffiliateLink,
  deleteAffiliateLink
};
