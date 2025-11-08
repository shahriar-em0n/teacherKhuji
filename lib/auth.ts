// Auth utilities (client-safe)
import { supabase } from './supabaseClient';
import type { UserRole } from './types';

// Check if a user is an admin (client-side)
export async function isUserAdmin(userId: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('admins')
      .select('id')
      .eq('user_id', userId)
      .limit(1);

    if (error) {
      console.error('Admin check error:', error);
      return false;
    }
    
    return data && data.length > 0;
  } catch (err) {
    console.error('Admin check exception:', err);
    return false;
  }
}

// Get current user from session (client-side)
export async function getCurrentUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.user || null;
}

// Get user role from profile (client-side)
export async function getUserRole(userId: string): Promise<UserRole | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('user_role')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Role check error:', error);
      return null;
    }
    
    return data?.user_role || null;
  } catch (err) {
    console.error('Role check exception:', err);
    return null;
  }
}

// Check if user is a teacher
export async function isTeacher(userId: string): Promise<boolean> {
  const role = await getUserRole(userId);
  return role === 'teacher';
}

// Check if user is a student
export async function isStudent(userId: string): Promise<boolean> {
  const role = await getUserRole(userId);
  return role === 'student';
}

// Get current user with role
export async function getCurrentUserWithRole(): Promise<{
  user: any;
  role: UserRole | null;
} | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  
  const role = await getUserRole(user.id);
  return { user, role };
}
