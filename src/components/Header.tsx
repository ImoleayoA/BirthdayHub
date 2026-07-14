import Link from 'next/link';
import BottomNav from '@/components/BottomNav';

export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-gold-200/50 bg-ivory-50/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl leading-none" aria-hidden>🎂</span>
            <span className="font-display font-semibold text-lg tracking-tight text-wine-500 group-hover:text-wine-600 transition-colors">
              Restplace Birthday Calendar
            </span>
          </Link>
          <Link
            href="/admin/login"
            className="text-xs font-medium text-ink-400 hover:text-wine-500 transition-colors"
          >
            Admin
          </Link>
        </div>
      </header>
      <BottomNav />
    </>
  );
}
