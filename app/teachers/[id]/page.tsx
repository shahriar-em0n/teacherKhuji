'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import type { TeacherProfile } from '@/lib/types';
import ContactRequestForm from '@/components/ContactRequestForm';

export default function TeacherDetailPage() {
  const params = useParams();
  const router = useRouter();
  const teacherId = params.id as string;

  const [teacher, setTeacher] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTeacher();
  }, [teacherId]);

  const loadTeacher = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('teacher_profiles')
        .select('*')
        .eq('id', teacherId)
        .eq('is_active', true)
        .single();

      if (fetchError) {
        setError('Teacher not found');
        setLoading(false);
        return;
      }

      setTeacher(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load teacher profile');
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

  if (error || !teacher) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error || 'Teacher not found'}</p>
          <button onClick={() => router.push('/search')} className="btn btn-primary">
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              {/* Header */}
              <div className="flex items-start gap-6 mb-6">
                {teacher.profile_photo_url ? (
                  <img
                    src={teacher.profile_photo_url}
                    alt={teacher.display_name}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-primary-100 flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary-700">
                      {teacher.display_name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}

                <div className="flex-1">
                  <h1 className="text-3xl font-bold mb-2">{teacher.display_name}</h1>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {teacher.is_verified && (
                      <span className="badge badge-success">✓ Verified</span>
                    )}
                    {teacher.is_online && (
                      <span className="badge badge-info">Online Available</span>
                    )}
                  </div>
                  <div className="text-gray-600 space-y-1">
                    {teacher.city && (
                      <p className="flex items-center gap-2">
                        <span>📍</span>
                        <span>
                          {teacher.city}
                          {teacher.country && teacher.country !== 'Bangladesh'
                            ? `, ${teacher.country}`
                            : ''}
                        </span>
                      </p>
                    )}
                    {teacher.experience_years !== null && (
                      <p className="flex items-center gap-2">
                        <span>🎓</span>
                        <span>{teacher.experience_years} years of experience</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Hourly Rate */}
              {teacher.hourly_rate !== null && (
                <div className="bg-primary-50 rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-600 mb-1">Hourly Rate</p>
                  <p className="text-2xl font-bold text-primary-700">
                    BDT {teacher.hourly_rate}
                  </p>
                </div>
              )}

              {/* About */}
              {teacher.about && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3">About</h2>
                  <p className="text-gray-700 whitespace-pre-wrap">{teacher.about}</p>
                </div>
              )}

              {/* Subjects */}
              {teacher.subjects && teacher.subjects.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3">Subjects</h2>
                  <div className="flex flex-wrap gap-2">
                    {teacher.subjects.map((subject) => (
                      <span key={subject} className="badge badge-info">
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Classes */}
              {teacher.classes && teacher.classes.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-3">Classes Taught</h2>
                  <div className="flex flex-wrap gap-2">
                    {teacher.classes.map((cls) => (
                      <span key={cls} className="badge badge-info">
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Contact */}
          <div className="lg:col-span-1">
            <div className="card sticky top-20">
              <h2 className="text-xl font-bold mb-4">Contact Teacher</h2>

              {/* WhatsApp CTA */}
              {teacher.whatsapp_number && (
                <a
                  href={`https://wa.me/${teacher.whatsapp_number.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn bg-green-600 text-white hover:bg-green-700 w-full mb-4 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              )}

              <div className="border-t border-gray-200 pt-4 mb-4">
                <p className="text-sm text-gray-600 mb-4">
                  Or send a contact request and the teacher will reach out to you
                </p>
              </div>

              <ContactRequestForm teacherId={teacher.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
