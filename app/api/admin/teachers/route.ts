import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { supabaseAdmin } from '@/lib/serverSupabase';
import { isUserAdminServer } from '@/lib/auth-server';

// Get all teachers (admin only)
export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user from auth header
    const token = authHeader.replace('Bearer ', '');
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is admin
    const isAdmin = await isUserAdminServer(user.id);
    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Get filter parameters
    const searchParams = request.nextUrl.searchParams;
    const verifiedFilter = searchParams.get('verified');

    // Build query using admin client (bypasses RLS)
    let query = supabaseAdmin.from('teacher_profiles').select('*').order('created_at', {
      ascending: false,
    });

    if (verifiedFilter === 'false') {
      query = query.eq('is_verified', false);
    } else if (verifiedFilter === 'true') {
      query = query.eq('is_verified', true);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching teachers:', error);
      return NextResponse.json(
        { error: 'Failed to fetch teachers' },
        { status: 500 }
      );
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
