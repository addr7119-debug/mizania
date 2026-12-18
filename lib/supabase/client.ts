// Supabase Client Wrapper
// Designed for both real Supabase integration and instant local offline/demo mode

export const isSupabaseConfigured = (): boolean => {
  return (
    typeof window !== 'undefined' &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
};

export interface SupabaseConfigStatus {
  isConfigured: boolean;
  url: string | null;
  mode: 'cloud' | 'local_demo';
}

export const getSupabaseStatus = (): SupabaseConfigStatus => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || null;
  const isConfigured = Boolean(url && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  return {
    isConfigured,
    url,
    mode: isConfigured ? 'cloud' : 'local_demo',
  };
};
