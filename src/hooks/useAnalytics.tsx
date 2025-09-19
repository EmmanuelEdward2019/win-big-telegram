import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';

// Generate a unique session ID
const generateSessionId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

// Get device type based on user agent
const getDeviceType = (userAgent: string): string => {
  if (/tablet|ipad|playbook|silk/i.test(userAgent)) {
    return 'tablet';
  }
  if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(userAgent)) {
    return 'mobile';
  }
  return 'desktop';
};

// Get browser name
const getBrowser = (userAgent: string): string => {
  if (userAgent.includes('Chrome')) return 'Chrome';
  if (userAgent.includes('Firefox')) return 'Firefox';
  if (userAgent.includes('Safari')) return 'Safari';
  if (userAgent.includes('Edge')) return 'Edge';
  if (userAgent.includes('Opera')) return 'Opera';
  return 'Unknown';
};

export const useAnalytics = () => {
  const [sessionId] = useState(() => generateSessionId());
  const [startTime] = useState(() => Date.now());

  const trackVisitor = async () => {
    try {
      const userAgent = navigator.userAgent;
      const deviceType = getDeviceType(userAgent);
      const browser = getBrowser(userAgent);
      
      // Track the visitor
      await supabase.from('analytics').insert({
        session_id: sessionId,
        user_agent: userAgent,
        page_url: window.location.href,
        referrer: document.referrer || null,
        device_type: deviceType,
        browser: browser,
        is_active: true
      });
    } catch (error) {
      console.error('Error tracking visitor:', error);
    }
  };

  const trackPageView = async (pageUrl: string) => {
    try {
      const userAgent = navigator.userAgent;
      const deviceType = getDeviceType(userAgent);
      const browser = getBrowser(userAgent);
      
      await supabase.from('analytics').insert({
        session_id: sessionId,
        user_agent: userAgent,
        page_url: pageUrl,
        referrer: document.referrer || null,
        device_type: deviceType,
        browser: browser,
        is_active: true
      });
    } catch (error) {
      console.error('Error tracking page view:', error);
    }
  };

  const updateDuration = async () => {
    try {
      const duration = Math.floor((Date.now() - startTime) / 1000);
      await supabase.rpc('update_visitor_duration', {
        session_id_param: sessionId,
        duration_param: duration
      });
    } catch (error) {
      console.error('Error updating duration:', error);
    }
  };

  useEffect(() => {
    // Track initial visit
    trackVisitor();

    // Update duration every 30 seconds
    const durationInterval = setInterval(updateDuration, 30000);

    // Track when user leaves
    const handleBeforeUnload = () => {
      updateDuration();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        updateDuration();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(durationInterval);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      updateDuration();
    };
  }, []);

  return {
    sessionId,
    trackPageView,
    updateDuration
  };
};