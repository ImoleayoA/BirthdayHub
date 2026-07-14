'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as XLSX from 'xlsx';
import { createClient } from '@/lib/supabase/client';
import type { Session } from '@supabase/supabase-js';

interface ParsedRow {
  name: string;
  birthday: string; // YYYY-MM-DD
  department: string | null;
  photo_url: string | null;
}

interface RowIssue {
  row: number;
  reason: string;
}

export default function AdminImportPage() {
  const router = useRouter();
  const supabase = createClient();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [issues, setIssues] = useState<RowIssue[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'done' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (!data.session) router.replace('/admin/login');
    });
  }, [router, supabase]);

  if (session === undefined) {
    return <p className="text-sm text-ink-400 text-center py-8">Loading…</p>;
  }
  if (!session) {
    return null; // redirecting
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push('/admin/login');
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setStatus('idle');
    setStatusMessage(null);

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = evt.target?.result;
      // cellDates:true so date columns come back as JS Date objects, not serials.
      const workbook = XLSX.read(data, { type: 'binary', cellDates: true });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const raw: Record<string, unknown>[] = XLSX.utils.sheet_to_json(sheet, { 
        defval: null, 
        raw: true,
      });

      const parsed: ParsedRow[] = [];
      const problems: RowIssue[] = [];

      raw.forEach((r, i) => {
        const rowNum = i + 2; // account for header row, 1-indexed
        const get = (key: string) => {
          const foundKey = Object.keys(r).find((k) => k.trim().toLowerCase() === key.toLowerCase());
          return foundKey ? r[foundKey] : null;
        };

        const name = String(get('Name') ?? '').trim();
        const birthdayRaw = get('Birthday');
        const department = get('Department');
        const photoUrl = get('Photo URL');

        if (!name) {
          problems.push({ row: rowNum, reason: 'Missing name' });
          return;
        }

        const birthday = toIsoDate(birthdayRaw);
        if (!birthday) {
          problems.push({ row: rowNum, reason: `Unrecognized birthday: "${birthdayRaw}"` });
          return;
        }

        parsed.push({
          name,
          birthday,
          department: department ? String(department).trim() : null,
          photo_url: photoUrl ? String(photoUrl).trim() : null,
        });
      });

      setRows(parsed);
      setIssues(problems);
    };
    reader.readAsBinaryString(file);
  }

  async function handleImport() {
    if (rows.length === 0) return;
    setStatus('uploading');
    setStatusMessage(null);

    // Match on name (case-insensitive) to upsert rather than duplicate existing members.
    const { error } = await (supabase as any).from('birthdays').upsert(
      rows.map((r) => ({
        name: r.name,
        birthday: r.birthday,
        department: r.department ?? null,
        photo_url: r.photo_url ?? null,
      })),
      { onConflict: 'name' }
    );

    if (error) {
      setStatus('error');
      setStatusMessage(error.message);
      return;
    }

    setStatus('done');
    setStatusMessage(`Imported ${rows.length} member${rows.length === 1 ? '' : 's'}. Everyone's screens just updated live.`);
    setRows([]);
    setIssues([]);
    setFileName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="font-display font-bold text-2xl text-ink-600">Import Members</h1>
        <button onClick={handleSignOut} className="text-xs font-semibold text-ink-400 hover:text-wine-500">
          Sign Out
        </button>
      </div>

      <div className="card p-5 space-y-4">
        <p className="text-sm text-ink-500">
          Upload an <code className="text-xs bg-gold-100 px-1.5 py-0.5 rounded">.xlsx</code> file with columns{' '}
          <strong>Name</strong>, <strong>Birthday</strong>, and optionally <strong>Department</strong> and{' '}
          <strong>Photo URL</strong>.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFile}
          className="block w-full text-sm text-ink-500 file:mr-3 file:rounded-lg file:border-0 file:bg-gold-400 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-wine-700 hover:file:bg-gold-500"
        />

        {fileName && (
          <div className="text-sm text-ink-500">
            <p className="font-medium">{fileName}</p>
            <p className="text-xs text-ink-400 mt-1">
              {rows.length} member{rows.length === 1 ? '' : 's'} ready to import
              {issues.length > 0 && `, ${issues.length} row${issues.length === 1 ? '' : 's'} skipped`}.
            </p>
          </div>
        )}

        {issues.length > 0 && (
          <div className="bg-wine-500/10 rounded-lg p-3 space-y-1">
            {issues.map((issue, i) => (
              <p key={i} className="text-xs text-wine-500">
                Row {issue.row}: {issue.reason}
              </p>
            ))}
          </div>
        )}

        {rows.length > 0 && (
          <div className="max-h-64 overflow-y-auto rounded-lg border border-gold-200/60 divide-y divide-gold-200/40">
            {rows.map((r, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 text-sm">
                <span className="text-ink-600 truncate">{r.name}</span>
                <span className="text-xs text-ink-400 shrink-0 ml-2">{r.birthday}</span>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={handleImport}
          disabled={rows.length === 0 || status === 'uploading'}
          className="w-full rounded-lg bg-wine-500 py-2.5 text-sm font-semibold text-ivory-50 shadow-soft transition-transform active:scale-[0.98] disabled:opacity-50"
        >
          {status === 'uploading' ? 'Importing…' : `Import ${rows.length || ''} Member${rows.length === 1 ? '' : 's'}`}
        </button>

        {statusMessage && (
          <p className={`text-xs ${status === 'error' ? 'text-wine-500' : 'text-gold-700'}`}>{statusMessage}</p>
        )}
      </div>
    </div>
  );
}

/** Converts an Excel cell value (Date object, ISO string, or Excel serial number) to "YYYY-MM-DD". */
function toIsoDate(value: unknown): string | null {
  if (!value) return null;

  if (value instanceof Date && !isNaN(value.getTime())) {
    const y = value.getFullYear();
    const m = String(value.getMonth() + 1).padStart(2, '0');
    const d = String(value.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();

    // Handles Excel dates like "28-Dec" or "28/12/2026"
    const parts = trimmed.split(/[-/]/);

    if (parts.length === 3) {
      let day;
      let month;
      let year;

      if (parts[0].length === 4) {
        // YYYY-MM-DD
        year = parts[0];
        month = parts[1];
        day = parts[2];
      } else {
        // DD-MM-YYYY
        day = parts[0];
        month = parts[1];
        year = parts[2];
      }

      return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    const parsed = new Date(trimmed);

    if (!isNaN(parsed.getTime())) {
      return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}-${String(parsed.getDate()).padStart(2, '0')}`;
    }
  }

  return null;
}