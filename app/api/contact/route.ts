import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { validateContactRequest, normalizePhone } from '@/lib/validation';
import { RATE_LIMIT } from '@/lib/constants';
import type { ContactRequestFormData } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body: ContactRequestFormData & { teacher_id: string } = await request.json();

    // Validate input
    const validation = validateContactRequest(body);
    if (!validation.isValid) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    // Check if teacher exists and is active
    const { data: teacher, error: teacherError } = await supabase
      .from('teacher_profiles')
      .select('id, is_active')
      .eq('id', body.teacher_id)
      .single();

    if (teacherError || !teacher) {
      return NextResponse.json(
        { error: 'Teacher not found' },
        { status: 404 }
      );
    }

    if (!teacher.is_active) {
      return NextResponse.json(
        { error: 'This teacher is not accepting contact requests' },
        { status: 400 }
      );
    }

    // Rate limiting: Check if this phone number has already contacted this teacher in the last 24 hours
    const normalizedPhone = normalizePhone(body.student_phone);
    const rateLimitThreshold = new Date();
    rateLimitThreshold.setHours(
      rateLimitThreshold.getHours() - RATE_LIMIT.CONTACT_REQUEST_HOURS
    );

    const { data: recentRequest } = await supabase
      .from('contact_requests')
      .select('id, created_at')
      .eq('teacher_id', body.teacher_id)
      .eq('student_phone', normalizedPhone)
      .gte('created_at', rateLimitThreshold.toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (recentRequest) {
      return NextResponse.json(
        {
          error: `You have already contacted this teacher recently. Please wait ${RATE_LIMIT.CONTACT_REQUEST_HOURS} hours before sending another request.`,
        },
        { status: 429 }
      );
    }

    // Create contact request
    const { error: insertError } = await supabase.from('contact_requests').insert({
      teacher_id: body.teacher_id,
      student_name: body.student_name.trim(),
      student_phone: normalizedPhone,
      message: body.message?.trim() || null,
    });

    if (insertError) {
      console.error('Error creating contact request:', insertError);
      return NextResponse.json(
        { error: 'Failed to send contact request' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Contact request sent successfully',
    });
  } catch (error) {
    console.error('Unexpected error in contact request:', error);
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
