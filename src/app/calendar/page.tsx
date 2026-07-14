'use client';

import { useBirthdays } from '@/lib/hooks/useBirthdays';
import Calendar from '@/components/Calendar';

export default function CalendarPage() {
  const { members, loading, error } = useBirthdays();

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-ink-600 mb-4">Calendar</h1>
      {loading && <p className="text-sm text-ink-400 text-center py-8">Loading…</p>}
      {error && <p className="text-sm text-wine-500">Couldn&apos;t load birthdays: {error}</p>}
      {!loading && !error && <Calendar members={members} />}
      <p className="text-xs text-ink-400 text-center mt-4">
        Tap a day with a 🎂 to view that member&apos;s birthday details.
      </p>
    </div>
  );
}
