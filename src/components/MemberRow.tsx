import Link from 'next/link';
import Image from 'next/image';
import { formatMonthDay } from '@/lib/date-utils';
import type { Member } from '@/lib/types';

export default function MemberRow({
  member,
  trailing,
}: {
  member: Member;
  /** Optional trailing label, e.g. "Tomorrow" or "5 Days" for countdown/upcoming views. */
  trailing?: string;
}) {
  return (
    <Link
      href={`/member/${member.id}`}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 hover:bg-gold-100/50 transition-colors"
    >
      {member.photo_url ? (
        <Image
          src={member.photo_url}
          alt={member.name}
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-cover shrink-0"
        />
      ) : (
        <div className="h-10 w-10 rounded-full bg-gold-200/70 flex items-center justify-center text-lg shrink-0">
          🎂
        </div>
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink-600 truncate">{member.name}</p>
        {member.department && (
          <p className="text-xs text-ink-400 truncate">{member.department}</p>
        )}
      </div>
      <div className="text-right shrink-0">
        <p className="text-xs font-semibold text-wine-500">{trailing ?? formatMonthDay(member.birthday)}</p>
      </div>
    </Link>
  );
}
