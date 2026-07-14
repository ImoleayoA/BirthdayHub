'use client';

import { useMemo, useState } from 'react';
import { useBirthdays } from '@/lib/hooks/useBirthdays';
import { formatMonthDay } from '@/lib/date-utils';
import MemberRow from '@/components/MemberRow';

export default function SearchPage() {
  const { members, loading, error } = useBirthdays();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return members;
    return members.filter((m) => m.name.toLowerCase().includes(q));
  }, [members, query]);

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-ink-600 mb-4">Search</h1>

      <div className="relative mb-4">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden>🔍</span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          autoFocus
          className="w-full rounded-xl border border-gold-200 bg-ivory-50 py-3 pl-11 pr-4 text-sm text-ink-600 placeholder:text-ink-400 shadow-card focus:border-gold-500 focus:outline-none"
        />
      </div>

      {loading && <p className="text-sm text-ink-400 text-center py-8">Loading…</p>}
      {error && <p className="text-sm text-wine-500">Couldn&apos;t load birthdays: {error}</p>}

      {!loading && !error && (
        <div className="card divide-y divide-gold-200/40 px-1">
          {results.length === 0 ? (
            <p className="text-sm text-ink-400 text-center py-8">No members match &ldquo;{query}&rdquo;.</p>
          ) : (
            results.map((m) => (
              <MemberRow key={m.id} member={m} trailing={formatMonthDay(m.birthday)} />
            ))
          )}
        </div>
      )}
    </div>
  );
}
