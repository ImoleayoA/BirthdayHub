'use client';

import { useEffect } from 'react';

/** Registers the offline service worker once the app has hydrated in the browser. */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        // Non-fatal — the app still works without offline support.
      });
    }
  }, []);

  return null;
}
