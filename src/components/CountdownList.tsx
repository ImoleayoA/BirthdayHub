import { relativeLabel } from '@/lib/date-utils';
import MemberRow from '@/components/MemberRow';
import type { MemberWithNextOccurrence } from '@/lib/types';

export default function CountdownList({ members }: { members: MemberWithNextOccurrence[] }) {
  if (members.length === 0) return null;

  return (
    <section className="mt-6 animate-rise">
      <h3 className="font-display font-semibold text-base text-ink-600 mb-2 px-1">
        Countdown
      </h3>
      <div className="card divide-y divide-gold-200/40 px-1">
        {members.map((m) => (
          <MemberRow key={m.id} member={m} trailing={relativeLabel(m.daysUntil)} />
        ))}
      </div>
    </section>
  );
}
