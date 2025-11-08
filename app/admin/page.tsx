'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { isUserAdmin } from '@/lib/auth';
import type { TeacherProfile } from '@/lib/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [filter, setFilter] = useState<'all' | 'unverified' | 'verified'>('all');
  const [authToken, setAuthToken] = useState<string>('');

  useEffect(() => {
    checkAdminAccess();
  }, []);

  useEffect(() => {
    if (authToken) {
      loadTeachers();
    }
  }, [filter, authToken]);

  const checkAdminAccess = async () => {
    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        router.push('/auth/signin');
        return;
      }

      const isAdmin = await isUserAdmin(session.user.id);
      if (!isAdmin) {
        router.push('/');
        return;
      }

      setAuthToken(session.access_token);
      setLoading(false);
    } catch (error) {
      console.error('Error checking admin access:', error);
      router.push('/');
    }
  };

  const loadTeachers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter === 'unverified') {
        params.append('verified', 'false');
      } else if (filter === 'verified') {
        params.append('verified', 'true');
      }

      const response = await fetch(`/api/admin/teachers?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const result = await response.json();

      if (response.ok) {
        setTeachers(result.data || []);
      } else {
        console.error('Failed to load teachers:', result.error);
      }
    } catch (error) {
      console.error('Error loading teachers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyToggle = async (teacherId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/teachers/${teacherId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ is_verified: !currentStatus }),
      });

      if (response.ok) {
        loadTeachers();
      } else {
        const result = await response.json();
        alert('Error: ' + result.error);
      }
    } catch (error) {
      console.error('Error toggling verification:', error);
      alert('Failed to update verification status');
    }
  };

  const handleActiveToggle = async (teacherId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/teachers/${teacherId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({ is_active: !currentStatus }),
      });

      if (response.ok) {
        loadTeachers();
      } else {
        const result = await response.json();
        alert('Error: ' + result.error);
      }
    } catch (error) {
      console.error('Error toggling active status:', error);
      alert('Failed to update active status');
    }
  };

  const handleDelete = async (teacherId: string, teacherName: string) => {
    if (
      !confirm(
        `Are you sure you want to delete ${teacherName}? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/teachers/${teacherId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      if (response.ok) {
        loadTeachers();
      } else {
        const result = await response.json();
        alert('Error: ' + result.error);
      }
    } catch (error) {
      console.error('Error deleting teacher:', error);
      alert('Failed to delete teacher');
    }
  };

  if (loading && !authToken) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Checking access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage teacher profiles and verification</p>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
            >
              All Teachers ({teachers.length})
            </button>
            <button
              onClick={() => setFilter('unverified')}
              className={`btn ${filter === 'unverified' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Unverified
            </button>
            <button
              onClick={() => setFilter('verified')}
              className={`btn ${filter === 'verified' ? 'btn-primary' : 'btn-secondary'}`}
            >
              Verified
            </button>
          </div>
        </div>

        {/* Teachers List */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading teachers...</p>
          </div>
        ) : teachers.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-600">No teachers found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="card">
                <div className="flex items-start gap-4">
                  {/* Profile Photo */}
                  {teacher.profile_photo_url ? (
                    <img
                      src={teacher.profile_photo_url}
                      alt={teacher.display_name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary-700">
                        {teacher.display_name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}

                  {/* Teacher Info */}
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">{teacher.display_name}</h3>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {teacher.is_verified && (
                        <span className="badge badge-success">✓ Verified</span>
                      )}
                      {!teacher.is_verified && (
                        <span className="badge badge-warning">Pending Verification</span>
                      )}
                      {teacher.is_active ? (
                        <span className="badge badge-success">Active</span>
                      ) : (
                        <span className="badge bg-red-100 text-red-800">Inactive</span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      {teacher.city && <p>📍 {teacher.city}</p>}
                      <p>📚 {teacher.subjects.join(', ')}</p>
                      <p>🎓 {teacher.classes.join(', ')}</p>
                      {teacher.whatsapp_number && (
                        <p>📱 {teacher.whatsapp_number}</p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => handleVerifyToggle(teacher.id, teacher.is_verified)}
                      className={`btn text-sm ${
                        teacher.is_verified ? 'btn-secondary' : 'btn-primary'
                      }`}
                    >
                      {teacher.is_verified ? 'Unverify' : 'Verify'}
                    </button>
                    <button
                      onClick={() => handleActiveToggle(teacher.id, teacher.is_active)}
                      className={`btn text-sm ${
                        teacher.is_active ? 'btn-secondary' : 'btn-primary'
                      }`}
                    >
                      {teacher.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDelete(teacher.id, teacher.display_name)}
                      className="btn btn-danger text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
