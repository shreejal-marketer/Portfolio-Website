'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const measurementId = 'G-P02LT5NPFR';
const tagManagerId = 'GTM-TSHB456P';
const consentKey = 'digital-shreejal-analytics-consent';

export function GoogleAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<'granted' | 'denied' | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(consentKey);
    setConsent(saved === 'granted' || saved === 'denied' ? saved : null);
  }, []);

  useEffect(() => {
    if (consent !== 'granted' || typeof window.gtag !== 'function') return;
    window.gtag('config', measurementId, {
      page_path: pathname + window.location.search
    });
  }, [consent, pathname]);

  const updateConsent = (value: 'granted' | 'denied') => {
    window.localStorage.setItem(consentKey, value);
    setConsent(value);
  };

  return (
    <>
      {consent === 'granted' ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
          <Script id="google-analytics-config" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('consent', 'default', { analytics_storage: 'granted' });
              gtag('config', '${measurementId}', { send_page_view: false });`}
          </Script>
          <Script id="google-tag-manager" src={`https://www.googletagmanager.com/gtm.js?id=${tagManagerId}`} strategy="afterInteractive" />
        </>
      ) : null}
      {consent === null ? (
        <div className="fixed bottom-4 left-4 right-4 z-[80] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-line bg-white p-4 shadow-premium sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-6 text-muted">We use Google Analytics to understand site visits and improve the experience. You can allow or decline analytics cookies.</p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => updateConsent('denied')} className="focus-ring rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-surface">Decline</button>
            <button type="button" onClick={() => updateConsent('granted')} className="focus-ring rounded-xl brand-gradient px-4 py-2 text-sm font-semibold text-white hover:brightness-105">Allow Analytics</button>
          </div>
        </div>
      ) : null}
    </>
  );
}

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
