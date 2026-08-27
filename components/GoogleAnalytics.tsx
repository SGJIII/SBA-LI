import Script from "next/script";
import { GOOGLE_ANALYTICS_ID } from "@/lib/analytics";

const initializeGoogleAnalytics = `
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
  if (!window.shorelineGoogleAnalyticsInitialized) {
    window.gtag('js', new Date());
    window.gtag('config', '${GOOGLE_ANALYTICS_ID}', {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    window.shorelineGoogleAnalyticsInitialized = true;
  }
`;

export function GoogleAnalytics() {
  return (
    <>
      <Script id="shoreline-google-analytics-init" strategy="afterInteractive">
        {initializeGoogleAnalytics}
      </Script>
      <Script
        id="shoreline-google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
