// Loads Google Analytics (GA4) for windievictoria.com.
// The Measurement ID is public (it appears in every page that uses it).
// To override it, set VITE_GA_MEASUREMENT_ID in Vercel's Environment Variables.
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-JM4VM7SM9S';

if (measurementId && typeof window !== 'undefined') {
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);
}
