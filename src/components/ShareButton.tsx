'use client';

import { useState } from 'react';
import { whatsAppShareFor } from '@/lib/date-utils';

export default function ShareButton({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const message = whatsAppShareFor(name);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API can fail without HTTPS/permissions — fall back to opening
      // WhatsApp directly with the message pre-filled instead.
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    }
  }

  return (
    <button
      onClick={handleShare}
      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-soft transition-transform active:scale-[0.98] hover:brightness-105"
    >
      <span aria-hidden>{copied ? '✅' : '💬'}</span>
      {copied ? 'Greeting copied — paste it in WhatsApp' : 'Share to WhatsApp'}
    </button>
  );
}
