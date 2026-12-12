import { useEffect, useRef } from 'react';

/**
 * Reports reading behavior (dwell time and scroll depth) to the tracking service.
 * Renders nothing and stays inert when NEXT_PUBLIC_TRACK_URL is not configured.
 */
export default function ReadingBeacon({ slug, topic = 'general' }) {
  const startRef = useRef(null);
  const maxScrollRef = useRef(0);
  const sentRef = useRef({ dwell: false, scroll: false });

  useEffect(() => {
    const baseUrl = process.env.NEXT_PUBLIC_TRACK_URL;
    if (!baseUrl || typeof window === 'undefined') {
      return undefined;
    }

    startRef.current = Date.now();
    maxScrollRef.current = 0;

    const getSubscriber = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        return params.get('subscriber') || window.localStorage.getItem('opensemi_subscriber') || 'anonymous';
      } catch (error) {
        return 'anonymous';
      }
    };

    const track = (eventType, extra = {}) => {
      const key = eventType === 'scroll_depth' ? 'scroll' : 'dwell';
      if (sentRef.current[key]) {
        return;
      }
      sentRef.current[key] = true;

      const payload = {
        subscriber: getSubscriber(),
        slug,
        topic,
        event_type: eventType,
        url: window.location.href,
        dwell_seconds: Math.round((Date.now() - startRef.current) / 1000),
        scroll_depth_percent: Math.round(maxScrollRef.current),
        ...extra,
      };

      try {
        const body = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        if (navigator.sendBeacon) {
          navigator.sendBeacon(`${baseUrl.replace(/\/$/, '')}/beacon`, body);
        } else {
          fetch(`${baseUrl.replace(/\/$/, '')}/beacon`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            keepalive: true,
          });
        }
      } catch (error) {
        // Tracking must never break reading.
      }
    };

    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        maxScrollRef.current = 100;
        return;
      }
      const percent = (window.scrollY / scrollable) * 100;
      maxScrollRef.current = Math.max(maxScrollRef.current, Math.min(100, percent));
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        track('dwell_time');
        track('scroll_depth');
      }
    };

    const handlePageHide = () => {
      track('dwell_time');
      track('scroll_depth');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      track('dwell_time');
      track('scroll_depth');
    };
  }, [slug, topic]);

  return null;
}
