import type { Member, MemberWithNextOccurrence } from '@/lib/types';

/**
 * Birthdays are stored with a full date, but we only ever care about
 * month + day for "next occurrence" logic — the stored year is just
 * whatever the admin entered (or a placeholder) and is ignored here.
 */

function startOfDay(d: Date): Date {
  const copy = new Date(d);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

/** Parses a "YYYY-MM-DD" string into month (1-12) and day, avoiding timezone drift. */
export function parseMonthDay(isoDate: string): { month: number; day: number } {
  const [, m, d] = isoDate.split('-').map(Number);
  return { month: m, day: d };
}

/** Handles Feb 29 birthdays in non-leap years by celebrating on Feb 28. */
function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/** Given a member, returns the next date (today or in the future) their birthday occurs. */
export function getNextOccurrence(birthday: string, from: Date = new Date()): Date {
  const today = startOfDay(from);
  const { month, day } = parseMonthDay(birthday);

  let year = today.getFullYear();
  let safeDay = day;
  if (month === 2 && day === 29 && !isLeapYear(year)) safeDay = 28;

  let candidate = startOfDay(new Date(year, month - 1, safeDay));

  if (candidate < today) {
    year += 1;
    safeDay = month === 2 && day === 29 && !isLeapYear(year) ? 28 : day;
    candidate = startOfDay(new Date(year, month - 1, safeDay));
  }

  return candidate;
}

export function daysBetween(a: Date, b: Date): number {
  const MS_PER_DAY = 1000 * 60 * 60 * 24;
  return Math.round((startOfDay(b).getTime() - startOfDay(a).getTime()) / MS_PER_DAY);
}

/** Enriches members with their next occurrence + days until, sorted soonest-first. */
export function withNextOccurrence(members: Member[], from: Date = new Date()): MemberWithNextOccurrence[] {
  const today = startOfDay(from);
  return members
    .map((m) => {
      const nextOccurrence = getNextOccurrence(m.birthday, today);
      return { ...m, nextOccurrence, daysUntil: daysBetween(today, nextOccurrence) };
    })
    .sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name));
}

export function getTodaysBirthdays(members: Member[], from: Date = new Date()): MemberWithNextOccurrence[] {
  return withNextOccurrence(members, from).filter((m) => m.daysUntil === 0);
}

export function getUpcomingBirthdays(
  members: Member[],
  from: Date = new Date(),
  withinDays = 60
): MemberWithNextOccurrence[] {
  return withNextOccurrence(members, from).filter((m) => m.daysUntil > 0 && m.daysUntil <= withinDays);
}

/** Human relative label: "Today", "Tomorrow", "5 Days", "3 Weeks". */
export function relativeLabel(daysUntil: number): string {
  if (daysUntil === 0) return 'Today';
  if (daysUntil === 1) return 'Tomorrow';
  if (daysUntil < 14) return `${daysUntil} Days`;
  const weeks = Math.round(daysUntil / 7);
  return `${weeks} Weeks`;
}

/** Buckets upcoming birthdays into "This Week" / "This Month" / "Later" sections. */
export function bucketUpcoming(members: MemberWithNextOccurrence[]) {
  const thisWeek: MemberWithNextOccurrence[] = [];
  const thisMonth: MemberWithNextOccurrence[] = [];
  const later: MemberWithNextOccurrence[] = [];

  for (const m of members) {
    if (m.daysUntil <= 7) thisWeek.push(m);
    else if (m.daysUntil <= 31) thisMonth.push(m);
    else later.push(m);
  }

  return { thisWeek, thisMonth, later };
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function formatMonthDay(isoDate: string): string {
  const { month, day } = parseMonthDay(isoDate);
  return `${MONTH_NAMES[month - 1]} ${day}`;
}

/** Groups members by birth month (1-12) for the "By Month" list view. */
export function groupByMonth(members: Member[]): Record<number, Member[]> {
  const groups: Record<number, Member[]> = {};
  for (let i = 1; i <= 12; i++) groups[i] = [];
  for (const m of members) {
    const { month } = parseMonthDay(m.birthday);
    groups[month].push(m);
  }
  for (const month of Object.keys(groups)) {
    groups[Number(month)].sort((a, b) => parseMonthDay(a.birthday).day - parseMonthDay(b.birthday).day);
  }
  return groups;
}

export function greetingFor(name: string): string {
  return `🎉 Today we celebrate ${name}. We thank God for the gift of your life and pray for many more blessed years.`;
}

export function whatsAppShareFor(name: string): string {
  return `🎉 Happy Birthday to ${name}! 🎂 We thank God for your life. Enjoy your special day! 🙏❤️`;
}
