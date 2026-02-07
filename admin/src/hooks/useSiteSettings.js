import { useState, useEffect } from 'react';
import axios from 'axios';

export const useSiteSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data } = await axios.get('/api/settings');
        setSettings(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching site settings:', error);
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const isAdEnabled = (adSlotName) => {
    if (!settings?.adsense?.enabled) return false;
    return settings.adsense.adSlots[adSlotName]?.enabled || false;
  };

  const getAdSlot = (adSlotName) => {
    if (!settings?.adsense?.enabled) return null;
    return settings.adsense.adSlots[adSlotName] || null;
  };

  return {
    settings,
    loading,
    isAdEnabled,
    getAdSlot,
    adsensePublisherId: settings?.adsense?.publisherId,
    seo: settings?.seo
  };
};
