'use client';

import { useState, useEffect, FormEvent } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { getUserRole } from '@/lib/auth';
import { SUBJECTS, CLASSES, CITIES } from '@/lib/constants';
import type { TeacherProfile, PaginatedResponse, UserRole } from '@/lib/types';
import TeacherCard from '@/components/TeacherCard';

export default function SearchPage() {
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [checkingRole, setCheckingRole] = useState(true);
  const [teachers, setTeachers] = useState<TeacherProfile[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  // Filters
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [city, setCity] = useState('');
  const [isOnline, setIsOnline] = useState<boolean | undefined>(undefined);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  useEffect(() => {
    // Check user role
    const checkRole = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const role = await getUserRole(user.id);
        setUserRole(role);
      }
      setCheckingRole(false);
    };
    
    checkRole();
    performSearch(1);
  }, []);

  useEffect(() => {
    performSearch(1);
  }, [subject, classFilter, city, isOnline, verifiedOnly]);

  const performSearch = async (page: number) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.append('query', query);
      if (subject) params.append('subject', subject);
      if (classFilter) params.append('class', classFilter);
      if (city) params.append('city', city);
      if (isOnline !== undefined) params.append('is_online', String(isOnline));
      if (verifiedOnly) params.append('verified_only', 'true');
      params.append('page', String(page));
      params.append('limit', String(pagination.limit));

      const response = await fetch(`/api/search?${params.toString()}`);
      const data: PaginatedResponse<TeacherProfile> = await response.json();

      if (response.ok) {
        setTeachers(data.data);
        setPagination({
          page: data.page,
          limit: data.limit,
          total: data.total,
          totalPages: data.totalPages,
        });
      } else {
        console.error('Search failed:', data);
      }
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    performSearch(1);
  };

  const handlePageChange = (newPage: number) => {
    performSearch(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setQuery('');
    setSubject('');
    setClassFilter('');
    setCity('');
    setIsOnline(undefined);
    setVerifiedOnly(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8">Find Teachers</h1>

        {/* Teacher Info Banner */}
        {!checkingRole && userRole === 'teacher' && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">ℹ️</span>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Teacher Account</h3>
                <p className="text-blue-800 text-sm">
                  You're viewing this as a teacher. Students use this page to find and connect with teachers like you.
                  To manage your profile, visit <a href="/teacher/profile" className="underline font-medium">My Profile</a>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="card mb-6 sm:mb-8">
          <form onSubmit={handleSearchSubmit} className="space-y-4 sm:space-y-6">
            {/* Search Query */}
            <div>
              <label htmlFor="query" className="block text-sm font-medium mb-2">
                Search by name or keywords
              </label>
              <div className="flex gap-2">
                <input
                  id="query"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="input flex-1"
                  placeholder="e.g., Mathematics, Physics, experienced teacher..."
                />
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  Search
                </button>
              </div>
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="input"
                  disabled={loading}
                >
                  <option value="">All Subjects</option>
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="class" className="block text-sm font-medium mb-2">
                  Class
                </label>
                <select
                  id="class"
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="input"
                  disabled={loading}
                >
                  <option value="">All Classes</option>
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-2">
                  City
                </label>
                <select
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="input"
                  disabled={loading}
                >
                  <option value="">All Cities</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isOnline === true}
                  onChange={(e) => setIsOnline(e.target.checked ? true : undefined)}
                  className="rounded text-primary-600 focus:ring-primary-500"
                  disabled={loading}
                />
                <span className="text-sm">Online tutoring available</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded text-primary-600 focus:ring-primary-500"
                  disabled={loading}
                />
                <span className="text-sm">Verified teachers only</span>
              </label>
            </div>

            {/* Clear Filters */}
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              disabled={loading}
            >
              Clear all filters
            </button>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Searching...</p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                Found <span className="font-semibold">{pagination.total}</span> teacher
                {pagination.total !== 1 ? 's' : ''}
              </p>
            </div>

            {teachers.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-600 text-lg">
                  No teachers found matching your criteria. Try adjusting your filters.
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                  {teachers.map((teacher) => (
                    <TeacherCard key={teacher.id} teacher={teacher} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-2">
                    <button
                      onClick={() => handlePageChange(pagination.page - 1)}
                      disabled={pagination.page === 1}
                      className="btn btn-secondary"
                    >
                      Previous
                    </button>

                    <div className="flex gap-1">
                      {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                        .filter((page) => {
                          // Show first, last, current, and adjacent pages
                          return (
                            page === 1 ||
                            page === pagination.totalPages ||
                            Math.abs(page - pagination.page) <= 1
                          );
                        })
                        .map((page, index, array) => {
                          // Add ellipsis
                          if (index > 0 && page - array[index - 1] > 1) {
                            return (
                              <span key={`ellipsis-${page}`} className="px-3 py-2">
                                ...
                              </span>
                            );
                          }
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`px-3 py-2 rounded-lg ${
                                page === pagination.page
                                  ? 'bg-primary-600 text-white'
                                  : 'bg-white hover:bg-gray-100'
                              }`}
                            >
                              {page}
                            </button>
                          );
                        })}
                    </div>

                    <button
                      onClick={() => handlePageChange(pagination.page + 1)}
                      disabled={pagination.page === pagination.totalPages}
                      className="btn btn-secondary"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
