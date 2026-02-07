const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const SiteSettings = require('../models/SiteSettings');

// @desc    Generate XML sitemap
// @route   GET /sitemap.xml
// @access  Public
router.get('/sitemap.xml', async (req, res) => {
  try {
    const [products, categories, settings] = await Promise.all([
      Product.find().select('_id updatedAt'),
      Category.find().select('_id updatedAt'),
      SiteSettings.findOne()
    ]);

    const siteUrl = settings?.seo?.siteUrl || 'https://yourdomain.com';
    const currentDate = new Date().toISOString();

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';

    // Home page
    xml += '  <url>\n';
    xml += `    <loc>${siteUrl}/</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += '    <changefreq>daily</changefreq>\n';
    xml += '    <priority>1.0</priority>\n';
    xml += '  </url>\n';

    // Products page
    xml += '  <url>\n';
    xml += `    <loc>${siteUrl}/products</loc>\n`;
    xml += `    <lastmod>${currentDate}</lastmod>\n`;
    xml += '    <changefreq>daily</changefreq>\n';
    xml += '    <priority>0.9</priority>\n';
    xml += '  </url>\n';

    // Individual products
    products.forEach(product => {
      xml += '  <url>\n';
      xml += `    <loc>${siteUrl}/product/${product._id}</loc>\n`;
      xml += `    <lastmod>${product.updatedAt.toISOString()}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.8</priority>\n';
      xml += '  </url>\n';
    });

    // Category pages
    categories.forEach(category => {
      xml += '  <url>\n';
      xml += `    <loc>${siteUrl}/products?category=${category._id}</loc>\n`;
      xml += `    <lastmod>${category.updatedAt.toISOString()}</lastmod>\n`;
      xml += '    <changefreq>weekly</changefreq>\n';
      xml += '    <priority>0.7</priority>\n';
      xml += '  </url>\n';
    });

    // Static pages
    const staticPages = [
      { url: '/login', priority: '0.5', changefreq: 'monthly' },
      { url: '/register', priority: '0.5', changefreq: 'monthly' },
      { url: '/cart', priority: '0.6', changefreq: 'always' }
    ];

    staticPages.forEach(page => {
      xml += '  <url>\n';
      xml += `    <loc>${siteUrl}${page.url}</loc>\n`;
      xml += `    <lastmod>${currentDate}</lastmod>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += '  </url>\n';
    });

    xml += '</urlset>';

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    console.error('Sitemap generation error:', error);
    res.status(500).send('Error generating sitemap');
  }
});

// @desc    Generate robots.txt
// @route   GET /robots.txt
// @access  Public
router.get('/robots.txt', async (req, res) => {
  try {
    const settings = await SiteSettings.findOne();
    const siteUrl = settings?.seo?.siteUrl || 'https://yourdomain.com';

    let robotsTxt = 'User-agent: *\n';
    robotsTxt += 'Allow: /\n';
    robotsTxt += 'Disallow: /admin/\n';
    robotsTxt += 'Disallow: /api/\n';
    robotsTxt += 'Disallow: /checkout\n';
    robotsTxt += 'Disallow: /profile\n';
    robotsTxt += 'Disallow: /my-orders\n';
    robotsTxt += '\n';
    robotsTxt += `Sitemap: ${siteUrl}/sitemap.xml\n`;

    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
  } catch (error) {
    console.error('Robots.txt generation error:', error);
    res.status(500).send('Error generating robots.txt');
  }
});

module.exports = router;
