'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const measurementId = 'G-P02LT5NPFR';
// GTM-TSHB456P is intentionally not loaded: its published tags are not known,
// and loading it alongside direct GA4 may send duplicate pageviews.

export function GoogleAnalytics() {
  const pathname = usePathname();
  const initialPath = useRef(pathname);

  useEffect(() => {
    if (pathname === initialPath.current) return;
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'page_view', { page_path: pathname + window.location.search });
  }, [pathname]);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') {
            gtag('consent', 'default', { analytics_storage: 'denied' });
          }
          gtag('config', '${measurementId}', { send_page_view: false });
          gtag('event', 'page_view', { page_path: window.location.pathname + window.location.search });`}
      </Script>
    </>
  );
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
