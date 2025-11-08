'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import type { UserRole } from '@/lib/types';

export default function AuthCallbackPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get the session from URL hash
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();

        if (sessionError) {
          setError(sessionError.message);
          return;
        }

        if (session) {
          // Get role from URL params or localStorage
          let role: UserRole = (searchParams.get('role') as UserRole) || 
                               (localStorage.getItem('signup_role') as UserRole) || 
                               'student';
          
          // Clear localStorage
          localStorage.removeItem('signup_role');

          // Check if user already has a profile with role
          const { data: profile } = await supabase
            .from('profiles')
            .select('user_role')
            .eq('id', session.user.id)
            .single();

          // If profile exists and doesn't have a role set, or needs updating
          if (profile && !profile.user_role) {
            await supabase
              .from('profiles')
              .update({ user_role: role })
              .eq('id', session.user.id);
          }

          // Redirect based on role
          if (role === 'teacher') {
            router.push('/teacher/profile');
          } else {
            router.push('/search');
          }
          router.refresh();
        } else {
          setError('Authentication failed. Please try again.');
        }
      } catch (err) {
        setError('An unexpected error occurred during authentication.');
      }
    };

    handleCallback();
  }, [router, searchParams]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
        <div className="card max-w-md w-full">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Authentication Error</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <a href="/auth/signin" className="btn btn-primary w-full">
            Back to Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="card max-w-md w-full text-center">
        <div className="mb-4">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
        <h1 className="text-xl font-semibold mb-2">Completing Sign In...</h1>
        <p className="text-gray-600">Please wait while we redirect you.</p>
      </div>
    </div>
  );
}
