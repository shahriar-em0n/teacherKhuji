import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/serverSupabase';

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Find user by email
    const { data: users, error: userError } = await supabaseAdmin
      .from('auth.users')
      .select('id, email')
      .eq('email', email.toLowerCase().trim())
      .limit(1);

    if (userError) {
      // Try alternate method using auth admin API
      const { data: authUsers, error: authError } = await supabaseAdmin.auth.admin.listUsers();
      
      if (authError) {
        return NextResponse.json(
          { error: 'Failed to find user' },
          { status: 500 }
        );
      }

      const user = authUsers.users.find(u => u.email?.toLowerCase() === email.toLowerCase().trim());
      
      if (!user) {
        return NextResponse.json(
          { error: 'User not found. Make sure they have signed up first.' },
          { status: 404 }
        );
      }

      // Add as admin
      const { error: insertError } = await supabaseAdmin
        .from('admins')
        .insert({ user_id: user.id });

      if (insertError) {
        if (insertError.code === '23505') {
          return NextResponse.json(
            { message: 'User is already an admin' },
            { status: 200 }
          );
        }
        return NextResponse.json(
          { error: insertError.message },
          { status: 500 }
        );
      }

      return NextResponse.json({
        success: true,
        message: `Successfully added ${email} as admin`,
        user_id: user.id,
      });
    }

    if (!users || users.length === 0) {
      return NextResponse.json(
        { error: 'User not found. Make sure they have signed up first.' },
        { status: 404 }
      );
    }

    // Add as admin
    const { error: insertError } = await supabaseAdmin
      .from('admins')
      .insert({ user_id: users[0].id });

    if (insertError) {
      if (insertError.code === '23505') {
        return NextResponse.json(
          { message: 'User is already an admin' },
          { status: 200 }
        );
      }
      return NextResponse.json(
        { error: insertError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Successfully added ${email} as admin`,
      user_id: users[0].id,
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
