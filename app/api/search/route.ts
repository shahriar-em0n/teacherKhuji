import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { PAGINATION } from '@/lib/constants';
import type { SearchFilters, PaginatedResponse, TeacherProfile } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Parse query parameters
    const filters: SearchFilters = {
      query: searchParams.get('query') || undefined,
      subject: searchParams.get('subject') || undefined,
      class: searchParams.get('class') || undefined,
      city: searchParams.get('city') || undefined,
      is_online: searchParams.get('is_online') === 'true' ? true : undefined,
      verified_only: searchParams.get('verified_only') === 'true' ? true : undefined,
      page: parseInt(searchParams.get('page') || String(PAGINATION.DEFAULT_PAGE)),
      limit: Math.min(
        parseInt(searchParams.get('limit') || String(PAGINATION.DEFAULT_LIMIT)),
        PAGINATION.MAX_LIMIT
      ),
    };

    // Build query
    let query = supabase
      .from('teacher_profiles')
      .select('*', { count: 'exact' })
      .eq('is_active', true);

    // Apply filters
    if (filters.verified_only) {
      query = query.eq('is_verified', true);
    }

    if (filters.subject) {
      query = query.contains('subjects', [filters.subject]);
    }

    if (filters.class) {
      query = query.contains('classes', [filters.class]);
    }

    if (filters.city) {
      query = query.eq('city', filters.city);
    }

    if (filters.is_online !== undefined) {
      query = query.eq('is_online', filters.is_online);
    }

    // Full-text search on display_name and about
    if (filters.query && filters.query.trim().length > 0) {
      // Use textSearch for PostgreSQL full-text search
      query = query.textSearch('display_name', filters.query, {
        type: 'websearch',
        config: 'english',
      });
    }

    // Pagination
    const from = (filters.page! - 1) * filters.limit!;
    const to = from + filters.limit! - 1;
    query = query.range(from, to);

    // Order by created_at desc (newest first)
    query = query.order('created_at', { ascending: false });

    // Execute query
    const { data, error, count } = await query;

    if (error) {
      console.error('Search error:', error);
      return NextResponse.json(
        { error: 'Failed to search teachers', details: error.message },
        { status: 500 }
      );
    }

    const response: PaginatedResponse<TeacherProfile> = {
      data: data || [],
      total: count || 0,
      page: filters.page!,
      limit: filters.limit!,
      totalPages: Math.ceil((count || 0) / filters.limit!),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Unexpected error in search:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
