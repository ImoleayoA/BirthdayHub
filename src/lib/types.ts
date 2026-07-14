// Shared types for Restplace Birthday Calendar.

export interface Member {
  id: string;
  name: string;
  birthday: string; // ISO date string, e.g. "1990-07-14". Year may be a placeholder (see README).
  department: string | null;
  photo_url: string | null;
  created_at: string;
}

// Minimal typed schema for the Supabase client generics.
// If you regenerate types via `supabase gen types typescript`, swap this out.
export interface Database {
  public: {
    Tables: {
      birthdays: {
        Row: Member;
        Insert: Omit<Member, 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Omit<Member, 'id' | 'created_at'>>;
      };
    };
  };
}

export interface MemberWithNextOccurrence extends Member {
  nextOccurrence: Date; // The next calendar date this birthday falls on
  daysUntil: number; // 0 = today, 1 = tomorrow, etc.
}
