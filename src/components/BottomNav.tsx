'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/', label: 'Today', icon: '🎉' },
  { href: '/calendar', label: 'Calendar', icon: '📅' },
  { href: '/by-month', label: 'By Month', icon: '📋' },
  { href: '/search', label: 'Search', icon: '🔍' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-30 border-t border-gold-200/60 bg-ivory-50/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      aria-label="Primary"
    >
      <div className="max-w-2xl mx-auto grid grid-cols-4">
        {TABS.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition-colors ${
                active ? 'text-wine-500' : 'text-ink-400 hover:text-wine-400'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <span className={`text-lg leading-none ${active ? 'scale-110' : ''} transition-transform`} aria-hidden>
                {tab.icon}
              </span>
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
