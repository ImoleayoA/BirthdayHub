'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setSubmitting(false);

    if (error) {
      setError('Incorrect email or password.');
      return;
    }

    router.push('/admin/import');
  }

  return (
    <div className="max-w-sm mx-auto mt-6">
      <div className="text-center mb-6">
        <span className="text-3xl" aria-hidden>🔐</span>
        <h1 className="font-display font-bold text-2xl text-ink-600 mt-2">Admin Login</h1>
        <p className="text-sm text-ink-400 mt-1">Sign in to manage member birthdays.</p>
      </div>

      <form onSubmit={handleSubmit} className="card p-5 space-y-4">
        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-ink-500 mb-1.5">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gold-200 bg-ivory-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-xs font-semibold text-ink-500 mb-1.5">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gold-200 bg-ivory-50 px-3 py-2.5 text-sm focus:border-gold-500 focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-wine-500">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-wine-glow bg-wine-500 py-2.5 text-sm font-semibold text-ivory-50 shadow-soft transition-transform active:scale-[0.98] disabled:opacity-60"
        >
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>
      </form>

      <p className="text-xs text-ink-400 text-center mt-4">
        Admin accounts are created manually in Supabase — see the README.
      </p>
    </div>
  );
}
