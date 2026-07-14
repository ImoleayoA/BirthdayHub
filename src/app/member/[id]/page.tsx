'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { formatMonthDay, greetingFor } from '@/lib/date-utils';
import ShareButton from '@/components/ShareButton';
import type { Member } from '@/lib/types';

export default function MemberDetailPage({ params }: { params: { id: string } }) {
  const [member, setMember] = useState<Member | null | undefined>(undefined); // undefined = loading, null = not found

  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    supabase
      .from('birthdays')
      .select('*')
      .eq('id', params.id)
      .single()
      .then(({ data }) => {
        if (isMounted) setMember(data ?? null);
      });

    return () => {
      isMounted = false;
    };
  }, [params.id]);

  if (member === undefined) {
    return <p className="text-sm text-ink-400 text-center py-8">Loading…</p>;
  }

  if (member === null) {
    return (
      <div className="card p-6 text-center">
        <p className="font-display font-semibold text-lg text-ink-600">Member not found</p>
        <Link href="/" className="text-sm font-semibold text-wine-500 mt-2 inline-block">
          ← Back to Today &amp; Upcoming
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/" className="text-sm font-semibold text-wine-500 hover:text-wine-600 mb-4 inline-block">
        ← Back
      </Link>

      <div className="card overflow-hidden animate-rise">
        <div className="bg-celebration px-6 pt-8 pb-10 flex flex-col items-center text-center">
          {member.photo_url ? (
            <Image
              src={member.photo_url}
              alt={member.name}
              width={112}
              height={112}
              className="h-28 w-28 rounded-full object-cover ring-4 ring-ivory-50 shadow-card"
            />
          ) : (
            <div className="h-28 w-28 rounded-full bg-ivory-50 ring-4 ring-ivory-50 flex items-center justify-center text-5xl shadow-card">
              🎂
            </div>
          )}
          <h1 className="font-display font-bold text-2xl text-wine-700 mt-4">{member.name}</h1>
          {member.department && (
            <span className="text-xs font-medium text-wine-700/70 bg-ivory-50/60 rounded-full px-3 py-1 mt-2">
              {member.department}
            </span>
          )}
          <p className="text-sm font-semibold text-wine-700/90 mt-3">
            {formatMonthDay(member.birthday)}
          </p>
        </div>

        <div className="px-6 py-6 space-y-5">
          <p className="text-sm text-ink-500 leading-relaxed">{greetingFor(member.name)}</p>
          <ShareButton name={member.name} />
        </div>
      </div>
    </div>
  );
}
