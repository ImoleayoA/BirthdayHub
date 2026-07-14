'use client';

import Link from 'next/link';
import { useBirthdays } from '@/lib/hooks/useBirthdays';
import {
  getTodaysBirthdays,
  getUpcomingBirthdays,
  bucketUpcoming,
} from '@/lib/date-utils';
import BirthdayCard from '@/components/BirthdayCard';
import MemberRow from '@/components/MemberRow';
import CountdownList from '@/components/CountdownList';
import { relativeLabel } from '@/lib/date-utils';

export default function HomePage() {
  const { members, loading, error } = useBirthdays();

  const todays = getTodaysBirthdays(members);
  const upcoming = getUpcomingBirthdays(members);
  const { thisWeek, thisMonth } = bucketUpcoming(upcoming);
  const countdown = upcoming.slice(0, 5);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display font-bold text-2xl text-ink-600">
          Today &amp; Upcoming
        </h1>
        <Link
          href="/calendar"
          className="text-sm font-semibold text-wine-500 hover:text-wine-600 transition-colors whitespace-nowrap"
        >
          View Calendar →
        </Link>
      </div>

      {loading && <LoadingState />}
      {error && (
        <p className="text-sm text-wine-500 bg-wine-500/10 rounded-xl px-4 py-3">
          Couldn&apos;t load birthdays: {error}
        </p>
      )}

      {!loading && !error && (
        <>
          {todays.length > 0 ? (
            <div className="space-y-4">
              {todays.map((m) => (
                <BirthdayCard key={m.id} member={m} />
              ))}
            </div>
          ) : (
            <div className="card px-5 py-6 text-center animate-rise">
              <p className="text-3xl mb-2" aria-hidden>🕊️</p>
              <p className="font-display font-semibold text-lg text-ink-600">No birthdays today</p>
              <p className="text-sm text-ink-400 mt-1">Here&apos;s who&apos;s coming up next.</p>
            </div>
          )}

          {thisWeek.length > 0 && (
            <UpcomingSection title="This Week" members={thisWeek} />
          )}
          {thisMonth.length > 0 && (
            <UpcomingSection title="This Month" members={thisMonth} />
          )}
          {upcoming.length === 0 && todays.length === 0 && (
            <p className="text-sm text-ink-400 text-center mt-6">
              No birthdays in the next 60 days.
            </p>
          )}

          <CountdownList members={countdown} />
        </>
      )}
    </div>
  );
}

function UpcomingSection({
  title,
  members,
}: {
  title: string;
  members: ReturnType<typeof getUpcomingBirthdays>;
}) {
  return (
    <section className="mt-6 animate-rise">
      <h3 className="font-display font-semibold text-base text-ink-600 mb-2 px-1">{title}</h3>
      <div className="card divide-y divide-gold-200/40 px-1">
        {members.map((m) => (
          <MemberRow key={m.id} member={m} trailing={relativeLabel(m.daysUntil)} />
        ))}
      </div>
    </section>
  );
}

function LoadingState() {
  return (
    <div className="card px-5 py-8 text-center">
      <div className="h-8 w-8 mx-auto rounded-full border-2 border-gold-400 border-t-transparent animate-spin" />
      <p className="text-sm text-ink-400 mt-3">Loading birthdays…</p>
    </div>
  );
}
