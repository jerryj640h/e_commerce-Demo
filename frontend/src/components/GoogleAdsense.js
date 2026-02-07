import React, { useEffect } from 'react';
import './GoogleAdsense.css';

const GoogleAdsense = ({ 
  adSlot, 
  adFormat = 'auto', 
  fullWidthResponsive = true,
  adLayout = '',
  adLayoutKey = '',
  publisherId
}) => {
  useEffect(() => {
    // Push ad to AdSense
    try {
      if (window.adsbygoogle && publisherId) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, [publisherId]);

  if (!publisherId || !adSlot) {
    return null;
  }

  return (
    <div className="adsense-container">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={publisherId}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive}
        {...(adLayout && { 'data-ad-layout': adLayout })}
        {...(adLayoutKey && { 'data-ad-layout-key': adLayoutKey })}
      />
    </div>
  );
};

export default GoogleAdsense;
