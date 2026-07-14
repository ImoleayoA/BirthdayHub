'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Member } from '@/lib/types';

/**
 * Loads all members and keeps them live-synced via Supabase Realtime, so
 * every connected screen updates instantly when an admin imports new data
 * (requirement: "no refresh needed").
 */
export function useBirthdays() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    let isMounted = true;

    async function load() {
      const { data, error } = await supabase
        .from('birthdays')
        .select('*')
        .order('name', { ascending: true });

      if (!isMounted) return;
      if (error) {
        setError(error.message);
      } else {
        setMembers(data ?? []);
      }
      setLoading(false);
    }

    load();

    const channel = supabase
      .channel('birthdays-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'birthdays' }, () => {
        // Any insert/update/delete anywhere just re-fetches the full list.
        // Simple and correct; the table is small (a church membership list).
        load();
      })
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return { members, loading, error };
}
