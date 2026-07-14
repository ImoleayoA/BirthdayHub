import Image from 'next/image';
import Link from 'next/link';
import { greetingFor } from '@/lib/date-utils';
import type { Member } from '@/lib/types';

/** The big celebratory hero card shown on the homepage when it's someone's birthday today. */
export default function BirthdayCard({ member }: { member: Member }) {
  return (
    <Link
      href={`/member/${member.id}`}
      className="relative block overflow-hidden rounded-3xl bg-celebration p-6 shadow-soft animate-rise"
    >
      <Confetti />
      <div className="relative flex flex-col items-center text-center gap-3">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-wine-700/80">
          Birthday Today
        </span>

        {member.photo_url ? (
          <div className="h-24 w-24 rounded-full ring-4 ring-ivory-50 overflow-hidden shadow-card">
            <Image
              src={member.photo_url}
              alt={member.name}
              width={96}
              height={96}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="h-24 w-24 rounded-full ring-4 ring-ivory-50 bg-ivory-50 flex items-center justify-center text-4xl shadow-card">
            🎂
          </div>
        )}

        <h2 className="font-display font-bold text-2xl text-wine-700 leading-snug">
          {member.name}
        </h2>

        {member.department && (
          <span className="text-xs font-medium text-wine-700/70 bg-ivory-50/60 rounded-full px-3 py-1">
            {member.department}
          </span>
        )}

        <p className="text-sm text-wine-700/90 leading-relaxed max-w-xs">
          {greetingFor(member.name)}
        </p>

        <span className="mt-1 text-xs font-semibold text-wine-700 underline underline-offset-4">
          Tap to view & share →
        </span>
      </div>
    </Link>
  );
}

/** A handful of static confetti dots — decorative, respects prefers-reduced-motion via global CSS. */
function Confetti() {
  const pieces = ['#FFFDF8', '#6B2737', '#FFFDF8', '#6B2737', '#FFFDF8', '#6B2737'];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {pieces.map((color, i) => (
        <span
          key={i}
          className="absolute top-0 h-2 w-2 rounded-sm animate-confetti"
          style={{
            left: `${8 + i * 16}%`,
            backgroundColor: color,
            animationDelay: `${i * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
}
