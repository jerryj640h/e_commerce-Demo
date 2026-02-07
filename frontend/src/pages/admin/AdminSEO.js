import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AdminSEO.css';

const AdminSEO = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    seo: {
      siteTitle: '',
      siteDescription: '',
      siteKeywords: '',
      siteUrl: '',
      ogImage: '',
      twitterHandle: '',
      googleAnalyticsId: '',
      googleSiteVerification: '',
      googleTagManagerId: ''
    },
    adsense: {
      enabled: false,
      publisherId: '',
      adSlots: {
        homePageTop: { enabled: false, slotId: '', format: 'auto' },
        homePageSidebar: { enabled: false, slotId: '', format: 'rectangle' },
        productListingTop: { enabled: false, slotId: '', format: 'horizontal' },
        productDetailSidebar: { enabled: false, slotId: '', format: 'vertical' },
        betweenProducts: { enabled: false, slotId: '', format: 'auto', frequency: 4 },
        footerAd: { enabled: false, slotId: '', format: 'horizontal' }
      }
    },
    socialMedia: {
      facebook: '',
      twitter: '',
      instagram: '',
      pinterest: '',
      youtube: ''
    },
    businessInfo: {
      companyName: '',
      email: '',
      phone: '',
      address: ''
    }
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const { data } = await axios.get('/api/settings');
      setSettings(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleSEOChange = (field, value) => {
    setSettings({
      ...settings,
      seo: { ...settings.seo, [field]: value }
    });
  };

  const handleAdSenseChange = (field, value) => {
    setSettings({
      ...settings,
      adsense: { ...settings.adsense, [field]: value }
    });
  };

  const handleAdSlotChange = (slotName, field, value) => {
    setSettings({
      ...settings,
      adsense: {
        ...settings.adsense,
        adSlots: {
          ...settings.adsense.adSlots,
          [slotName]: {
            ...settings.adsense.adSlots[slotName],
            [field]: value
          }
        }
      }
    });
  };

  const handleSocialMediaChange = (field, value) => {
    setSettings({
      ...settings,
      socialMedia: { ...settings.socialMedia, [field]: value }
    });
  };

  const handleBusinessInfoChange = (field, value) => {
    setSettings({
      ...settings,
      businessInfo: { ...settings.businessInfo, [field]: value }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      await axios.put('/api/settings', settings, config);
      toast.success('Settings updated successfully!');
      setSaving(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update settings');
      setSaving(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="admin-seo">
      <div className="container">
        <h1 className="page-title">SEO & AdSense Settings</h1>

        <form onSubmit={handleSubmit}>
          {/* SEO Settings */}
          <div className="card settings-section">
            <h2>🔍 SEO Settings</h2>
            
            <div className="form-group">
              <label>Site Title</label>
              <input
                type="text"
                value={settings.seo.siteTitle}
                onChange={(e) => handleSEOChange('siteTitle', e.target.value)}
                className="form-control"
                placeholder="Kitchen Appliance Store - Premium Kitchen Appliances"
              />
            </div>

            <div className="form-group">
              <label>Site Description</label>
              <textarea
                value={settings.seo.siteDescription}
                onChange={(e) => handleSEOChange('siteDescription', e.target.value)}
                className="form-control"
                rows="3"
                placeholder="Shop premium kitchen appliances..."
              />
            </div>

            <div className="form-group">
              <label>Keywords (comma separated)</label>
              <input
                type="text"
                value={settings.seo.siteKeywords}
                onChange={(e) => handleSEOChange('siteKeywords', e.target.value)}
                className="form-control"
                placeholder="kitchen appliances, blenders, coffee makers"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Site URL</label>
                <input
                  type="url"
                  value={settings.seo.siteUrl}
                  onChange={(e) => handleSEOChange('siteUrl', e.target.value)}
                  className="form-control"
                  placeholder="https://yourdomain.com"
                />
              </div>

              <div className="form-group">
                <label>OG Image URL</label>
                <input
                  type="text"
                  value={settings.seo.ogImage}
                  onChange={(e) => handleSEOChange('ogImage', e.target.value)}
                  className="form-control"
                  placeholder="/og-image.jpg"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Twitter Handle</label>
                <input
                  type="text"
                  value={settings.seo.twitterHandle}
                  onChange={(e) => handleSEOChange('twitterHandle', e.target.value)}
                  className="form-control"
                  placeholder="@yourbrand"
                />
              </div>

              <div className="form-group">
                <label>Google Analytics ID</label>
                <input
                  type="text"
                  value={settings.seo.googleAnalyticsId}
                  onChange={(e) => handleSEOChange('googleAnalyticsId', e.target.value)}
                  className="form-control"
                  placeholder="G-XXXXXXXXXX"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Google Site Verification</label>
                <input
                  type="text"
                  value={settings.seo.googleSiteVerification}
                  onChange={(e) => handleSEOChange('googleSiteVerification', e.target.value)}
                  className="form-control"
                  placeholder="verification code"
                />
              </div>

              <div className="form-group">
                <label>Google Tag Manager ID</label>
                <input
                  type="text"
                  value={settings.seo.googleTagManagerId}
                  onChange={(e) => handleSEOChange('googleTagManagerId', e.target.value)}
                  className="form-control"
                  placeholder="GTM-XXXXXXX"
                />
              </div>
            </div>
          </div>

          {/* Google AdSense Settings */}
          <div className="card settings-section">
            <h2>💰 Google AdSense Settings</h2>
            
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.adsense.enabled}
                  onChange={(e) => handleAdSenseChange('enabled', e.target.checked)}
                />
                <span>Enable Google AdSense</span>
              </label>
            </div>

            <div className="form-group">
              <label>AdSense Publisher ID</label>
              <input
                type="text"
                value={settings.adsense.publisherId}
                onChange={(e) => handleAdSenseChange('publisherId', e.target.value)}
                className="form-control"
                placeholder="ca-pub-XXXXXXXXXXXXXXXX"
              />
              <small className="form-hint">Find this in your AdSense account</small>
            </div>

            {settings.adsense.enabled && (
              <div className="ad-slots">
                <h3>Ad Placement Settings</h3>

                {/* Home Page Top Ad */}
                <div className="ad-slot-item">
                  <h4>Home Page - Top Banner</h4>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={settings.adsense.adSlots.homePageTop.enabled}
                        onChange={(e) => handleAdSlotChange('homePageTop', 'enabled', e.target.checked)}
                      />
                      <span>Enable</span>
                    </label>
                  </div>
                  {settings.adsense.adSlots.homePageTop.enabled && (
                    <>
                      <div className="form-group">
                        <label>Ad Slot ID</label>
                        <input
                          type="text"
                          value={settings.adsense.adSlots.homePageTop.slotId}
                          onChange={(e) => handleAdSlotChange('homePageTop', 'slotId', e.target.value)}
                          className="form-control"
                          placeholder="1234567890"
                        />
                      </div>
                      <div className="form-group">
                        <label>Ad Format</label>
                        <select
                          value={settings.adsense.adSlots.homePageTop.format}
                          onChange={(e) => handleAdSlotChange('homePageTop', 'format', e.target.value)}
                          className="form-control"
                        >
                          <option value="auto">Auto</option>
                          <option value="horizontal">Horizontal</option>
                          <option value="rectangle">Rectangle</option>
                          <option value="vertical">Vertical</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                {/* Product Listing Top Ad */}
                <div className="ad-slot-item">
                  <h4>Product Listing - Top Banner</h4>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={settings.adsense.adSlots.productListingTop.enabled}
                        onChange={(e) => handleAdSlotChange('productListingTop', 'enabled', e.target.checked)}
                      />
                      <span>Enable</span>
                    </label>
                  </div>
                  {settings.adsense.adSlots.productListingTop.enabled && (
                    <div className="form-group">
                      <label>Ad Slot ID</label>
                      <input
                        type="text"
                        value={settings.adsense.adSlots.productListingTop.slotId}
                        onChange={(e) => handleAdSlotChange('productListingTop', 'slotId', e.target.value)}
                        className="form-control"
                        placeholder="1234567890"
                      />
                    </div>
                  )}
                </div>

                {/* Between Products Ad */}
                <div className="ad-slot-item">
                  <h4>Between Products (In-feed Ads)</h4>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={settings.adsense.adSlots.betweenProducts.enabled}
                        onChange={(e) => handleAdSlotChange('betweenProducts', 'enabled', e.target.checked)}
                      />
                      <span>Enable</span>
                    </label>
                  </div>
                  {settings.adsense.adSlots.betweenProducts.enabled && (
                    <>
                      <div className="form-group">
                        <label>Ad Slot ID</label>
                        <input
                          type="text"
                          value={settings.adsense.adSlots.betweenProducts.slotId}
                          onChange={(e) => handleAdSlotChange('betweenProducts', 'slotId', e.target.value)}
                          className="form-control"
                          placeholder="1234567890"
                        />
                      </div>
                      <div className="form-group">
                        <label>Show Ad Every X Products</label>
                        <input
                          type="number"
                          value={settings.adsense.adSlots.betweenProducts.frequency}
                          onChange={(e) => handleAdSlotChange('betweenProducts', 'frequency', parseInt(e.target.value))}
                          className="form-control"
                          min="1"
                          max="20"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Product Detail Sidebar Ad */}
                <div className="ad-slot-item">
                  <h4>Product Detail - Sidebar</h4>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={settings.adsense.adSlots.productDetailSidebar.enabled}
                        onChange={(e) => handleAdSlotChange('productDetailSidebar', 'enabled', e.target.checked)}
                      />
                      <span>Enable</span>
                    </label>
                  </div>
                  {settings.adsense.adSlots.productDetailSidebar.enabled && (
                    <div className="form-group">
                      <label>Ad Slot ID</label>
                      <input
                        type="text"
                        value={settings.adsense.adSlots.productDetailSidebar.slotId}
                        onChange={(e) => handleAdSlotChange('productDetailSidebar', 'slotId', e.target.value)}
                        className="form-control"
                        placeholder="1234567890"
                      />
                    </div>
                  )}
                </div>

                {/* Footer Ad */}
                <div className="ad-slot-item">
                  <h4>Footer Banner</h4>
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={settings.adsense.adSlots.footerAd.enabled}
                        onChange={(e) => handleAdSlotChange('footerAd', 'enabled', e.target.checked)}
                      />
                      <span>Enable</span>
                    </label>
                  </div>
                  {settings.adsense.adSlots.footerAd.enabled && (
                    <div className="form-group">
                      <label>Ad Slot ID</label>
                      <input
                        type="text"
                        value={settings.adsense.adSlots.footerAd.slotId}
                        onChange={(e) => handleAdSlotChange('footerAd', 'slotId', e.target.value)}
                        className="form-control"
                        placeholder="1234567890"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Social Media Links */}
          <div className="card settings-section">
            <h2>📱 Social Media Links</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Facebook</label>
                <input
                  type="url"
                  value={settings.socialMedia.facebook}
                  onChange={(e) => handleSocialMediaChange('facebook', e.target.value)}
                  className="form-control"
                  placeholder="https://facebook.com/yourpage"
                />
              </div>

              <div className="form-group">
                <label>Twitter</label>
                <input
                  type="url"
                  value={settings.socialMedia.twitter}
                  onChange={(e) => handleSocialMediaChange('twitter', e.target.value)}
                  className="form-control"
                  placeholder="https://twitter.com/yourhandle"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Instagram</label>
                <input
                  type="url"
                  value={settings.socialMedia.instagram}
                  onChange={(e) => handleSocialMediaChange('instagram', e.target.value)}
                  className="form-control"
                  placeholder="https://instagram.com/yourprofile"
                />
              </div>

              <div className="form-group">
                <label>Pinterest</label>
                <input
                  type="url"
                  value={settings.socialMedia.pinterest}
                  onChange={(e) => handleSocialMediaChange('pinterest', e.target.value)}
                  className="form-control"
                  placeholder="https://pinterest.com/yourprofile"
                />
              </div>
            </div>

            <div className="form-group">
              <label>YouTube</label>
              <input
                type="url"
                value={settings.socialMedia.youtube}
                onChange={(e) => handleSocialMediaChange('youtube', e.target.value)}
                className="form-control"
                placeholder="https://youtube.com/yourchannel"
              />
            </div>
          </div>

          {/* Business Information */}
          <div className="card settings-section">
            <h2>🏢 Business Information</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label>Company Name</label>
                <input
                  type="text"
                  value={settings.businessInfo.companyName}
                  onChange={(e) => handleBusinessInfoChange('companyName', e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Contact Email</label>
                <input
                  type="email"
                  value={settings.businessInfo.email}
                  onChange={(e) => handleBusinessInfoChange('email', e.target.value)}
                  className="form-control"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={settings.businessInfo.phone}
                  onChange={(e) => handleBusinessInfoChange('phone', e.target.value)}
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={settings.businessInfo.address}
                  onChange={(e) => handleBusinessInfoChange('address', e.target.value)}
                  className="form-control"
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminSEO;
