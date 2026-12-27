// Loads Google Analytics (GA4) when a Measurement ID is set.
// Set VITE_GA_MEASUREMENT_ID (e.g. G-XXXXXXXXXX) in Vercel's Environment Variables,
// then redeploy. Without it, nothing is loaded.
const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;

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
