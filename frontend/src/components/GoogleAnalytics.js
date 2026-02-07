import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GoogleAnalytics = ({ trackingId }) => {
  const location = useLocation();

  useEffect(() => {
    if (!trackingId) return;

    // Load Google Analytics script
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${trackingId}`;
    script.async = true;
    document.head.appendChild(script);

    // Initialize GA
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    
    gtag('js', new Date());
    gtag('config', trackingId, {
      page_path: location.pathname + location.search,
    });
  }, [trackingId]);

  // Track page views on route change
  useEffect(() => {
    if (!trackingId || !window.gtag) return;

    window.gtag('config', trackingId, {
      page_path: location.pathname + location.search,
    });

    // Also track in our own analytics
    trackPageView(location.pathname);
  }, [location, trackingId]);

  const trackPageView = async (page) => {
    try {
      // Get device type
      const device = window.innerWidth < 768 ? 'mobile' : 
                     window.innerWidth < 1024 ? 'tablet' : 'desktop';
      
      // Get source (simplified)
      const source = document.referrer ? 'referral' : 'direct';

      await fetch('/api/analytics/pageview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ page, source, device })
      });
    } catch (error) {
      console.error('Analytics tracking error:', error);
    }
  };

  return null;
};

export default GoogleAnalytics;
