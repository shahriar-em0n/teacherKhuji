'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import type { TeacherProfile } from '@/lib/types';

export default function TeacherProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.push('/auth/signin');
        return;
      }

      const { data, error: profileError } = await supabase
        .from('teacher_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();

      if (profileError) {
        if (profileError.code === 'PGRST116') {
          // No profile found, redirect to create
          router.push('/teacher/profile/create');
          return;
        }
        setError(profileError.message);
        setLoading(false);
        return;
      }

      setProfile(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load profile');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <Link href="/" className="btn btn-primary">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8 lg:py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="card">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold">My Teacher Profile</h1>
            <Link href="/teacher/profile/edit" className="btn btn-primary w-full sm:w-auto text-center">
              Edit Profile
            </Link>
          </div>

          {/* Status badges */}
          <div className="flex gap-2 mb-6">
            {profile.is_verified ? (
              <span className="badge badge-success">✓ Verified</span>
            ) : (
              <span className="badge badge-warning">Pending Verification</span>
            )}
            {profile.is_active ? (
              <span className="badge badge-success">Active</span>
            ) : (
              <span className="badge bg-red-100 text-red-800">Inactive</span>
            )}
          </div>

          {/* Profile Photo */}
          {profile.profile_photo_url && (
            <div className="mb-6">
              <img
                src={profile.profile_photo_url}
                alt={profile.display_name}
                className="w-32 h-32 object-cover rounded-lg"
              />
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <ProfileField label="Display Name" value={profile.display_name} />
            <ProfileField
              label="Experience"
              value={
                profile.experience_years
                  ? `${profile.experience_years} years`
                  : 'Not specified'
              }
            />
            <ProfileField label="City" value={profile.city || 'Not specified'} />
            <ProfileField label="Country" value={profile.country || 'Not specified'} />
            <ProfileField
              label="Hourly Rate"
              value={profile.hourly_rate ? `BDT ${profile.hourly_rate}` : 'Not specified'}
            />
            <ProfileField
              label="WhatsApp"
              value={profile.whatsapp_number || 'Not specified'}
            />
          </div>

          {/* About */}
          {profile.about && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">About</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{profile.about}</p>
            </div>
          )}

          {/* Subjects */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Subjects</h3>
            <div className="flex flex-wrap gap-2">
              {profile.subjects.map((subject) => (
                <span key={subject} className="badge badge-info">
                  {subject}
                </span>
              ))}
            </div>
          </div>

          {/* Classes */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Classes</h3>
            <div className="flex flex-wrap gap-2">
              {profile.classes.map((cls) => (
                <span key={cls} className="badge badge-info">
                  {cls}
                </span>
              ))}
            </div>
          </div>

          {/* Online */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Teaching Mode</h3>
            <p className="text-gray-700">
              {profile.is_online ? 'Online & In-person' : 'In-person only'}
            </p>
          </div>
        </div>

        {/* Info box */}
        {!profile.is_verified && (
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <h3 className="font-semibold text-yellow-900 mb-2">
              Verification Pending
            </h3>
            <p className="text-yellow-800">
              Your profile is under review. Once verified, you'll be visible to
              students searching for teachers. This usually takes 1-2 business days.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm font-medium text-gray-500 mb-1">{label}</dt>
      <dd className="text-gray-900">{value}</dd>
    </div>
  );
}
