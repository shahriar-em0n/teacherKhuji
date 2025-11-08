// Server-only auth helpers
// IMPORTANT: This file is intended for server contexts only (API routes, server actions)

import { supabaseAdmin } from './serverSupabase';

export async function isUserAdminServer(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabaseAdmin
      .from('admins')
      .select('id')
      .eq('user_id', userId)
      .single();

    if (error) return false;
    return !!data;
  } catch {
    return false;
  }
}
