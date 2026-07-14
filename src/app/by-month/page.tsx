'use client';

import { useBirthdays } from '@/lib/hooks/useBirthdays';
import { groupByMonth, MONTH_NAMES, parseMonthDay } from '@/lib/date-utils';
import Link from 'next/link';

export default function ByMonthPage() {
  const { members, loading, error } = useBirthdays();
  const grouped = groupByMonth(members);

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-ink-600 mb-4">By Month</h1>

      {loading && <p className="text-sm text-ink-400 text-center py-8">Loading…</p>}
      {error && <p className="text-sm text-wine-500">Couldn&apos;t load birthdays: {error}</p>}

      {!loading && !error && (
        <div className="space-y-5">
          {MONTH_NAMES.map((name, i) => {
            const monthMembers = grouped[i + 1];
            if (monthMembers.length === 0) return null;
            return (
              <section key={name}>
                <h2 className="font-display font-semibold text-base text-ink-600 mb-2 px-1">{name}</h2>
                <div className="card divide-y divide-gold-200/40 px-1">
                  {monthMembers.map((m) => (
                    <Link
                      key={m.id}
                      href={`/member/${m.id}`}
                      className="flex items-center justify-between px-3 py-2.5 hover:bg-gold-100/50 transition-colors rounded-xl"
                    >
                      <span className="text-sm font-medium text-ink-600">{m.name}</span>
                      <span className="text-xs font-semibold text-wine-500 shrink-0 ml-3">
                        {parseMonthDay(m.birthday).day}
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          {members.length === 0 && (
            <p className="text-sm text-ink-400 text-center py-8">No members yet.</p>
          )}
        </div>
      )}
    </div>
  );
}
