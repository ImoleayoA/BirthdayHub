'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MONTH_NAMES, parseMonthDay } from '@/lib/date-utils';
import type { Member } from '@/lib/types';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function Calendar({ members }: { members: Member[] }) {
  const today = new Date();
  const [monthIndex, setMonthIndex] = useState(today.getMonth()); // 0-11
  const [year, setYear] = useState(today.getFullYear());

  const byDay = useMemo(() => {
    const map = new Map<number, Member[]>();
    for (const m of members) {
      const { month, day } = parseMonthDay(m.birthday);
      if (month !== monthIndex + 1) continue;
      if (!map.has(day)) map.set(day, []);
      map.get(day)!.push(m);
    }
    return map;
  }, [members, monthIndex]);

  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstWeekday).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function goPrev() {
    if (monthIndex === 0) {
      setMonthIndex(11);
      setYear((y) => y - 1);
    } else {
      setMonthIndex((m) => m - 1);
    }
  }

  function goNext() {
    if (monthIndex === 11) {
      setMonthIndex(0);
      setYear((y) => y + 1);
    } else {
      setMonthIndex((m) => m + 1);
    }
  }

  const isCurrentMonth = monthIndex === today.getMonth() && year === today.getFullYear();

  return (
    <div className="card p-4 animate-rise">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={goPrev}
          aria-label="Previous month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-ink-500 hover:bg-gold-100 transition-colors"
        >
          ‹
        </button>
        <h2 className="font-display font-semibold text-lg text-ink-600">
          {MONTH_NAMES[monthIndex]} {year}
        </h2>
        <button
          onClick={goNext}
          aria-label="Next month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-ink-500 hover:bg-gold-100 transition-colors"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAYS.map((w, i) => (
          <div key={i} className="text-center text-[11px] font-semibold text-ink-400 py-1">
            {w}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, idx) => {
          if (day === null) return <div key={idx} />;
          const dayMembers = byDay.get(day) ?? [];
          const hasBirthday = dayMembers.length > 0;
          const isToday = isCurrentMonth && day === today.getDate();

          const content = (
            <div
              className={`h-16 rounded-lg flex flex-col items-center justify-center gap-0.5 text-center px-0.5 transition-colors ${
                isToday ? 'ring-2 ring-wine-500' : ''
              } ${hasBirthday ? 'bg-celebration' : 'bg-ivory-100/60'}`}
            >
              <span className={`text-xs font-semibold ${hasBirthday ? 'text-wine-700' : 'text-ink-500'}`}>
                {day}
              </span>
              {hasBirthday && (
                <>
                  <span className="text-sm leading-none" aria-hidden>🎂</span>
                  <span className="text-[9px] leading-tight text-wine-700 font-medium truncate w-full px-0.5">
                    {dayMembers.length === 1
                      ? firstNameInitial(dayMembers[0].name)
                      : `${dayMembers.length} people`}
                  </span>
                </>
              )}
            </div>
          );

          if (hasBirthday && dayMembers.length === 1) {
            return (
              <Link key={idx} href={`/member/${dayMembers[0].id}`} aria-label={`${dayMembers[0].name}'s birthday`}>
                {content}
              </Link>
            );
          }

          return (
            <div key={idx}>
              {content}
              {hasBirthday && dayMembers.length > 1 && (
                <div className="mt-1 space-y-0.5">
                  {dayMembers.map((m) => (
                    <Link
                      key={m.id}
                      href={`/member/${m.id}`}
                      className="block text-[9px] text-center text-wine-500 hover:underline truncate"
                    >
                      {m.name.split(' ')[0]}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function firstNameInitial(fullName: string): string {
  const parts = fullName.trim().split(' ');
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[1][0]}.`;
}
