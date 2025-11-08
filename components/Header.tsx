'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { isUserAdmin, getUserRole } from '@/lib/auth';
import type { User } from '@supabase/supabase-js';
import type { UserRole } from '@/lib/types';

export default function Header() {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      if (session?.user) {
        isUserAdmin(session.user.id).then(setIsAdmin);
        getUserRole(session.user.id).then(setUserRole);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) {
        isUserAdmin(session.user.id).then(setIsAdmin);
        getUserRole(session.user.id).then(setUserRole);
      } else {
        setIsAdmin(false);
        setUserRole(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  const isActive = (path: string) => pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl text-gray-900">TeacherKhuji</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className={`font-medium transition-colors ${
                isActive('/')
                  ? 'text-primary-600'
                  : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              Home
            </Link>
            
            {/* Show Find Teachers only for students or non-logged-in users */}
            {(!user || userRole === 'student') && (
              <Link
                href="/search"
                className={`font-medium transition-colors ${
                  isActive('/search')
                    ? 'text-primary-600'
                    : 'text-gray-700 hover:text-primary-600'
                }`}
              >
                Find Teachers
              </Link>
            )}

            {!loading && (
              <>
                {user ? (
                  <>
                    {/* Show My Profile only for teachers */}
                    {userRole === 'teacher' && (
                      <Link
                        href="/teacher/profile"
                        className={`font-medium transition-colors ${
                          pathname?.startsWith('/teacher')
                            ? 'text-primary-600'
                            : 'text-gray-700 hover:text-primary-600'
                        }`}
                      >
                        My Profile
                      </Link>
                    )}
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className={`font-medium transition-colors ${
                          pathname?.startsWith('/admin')
                            ? 'text-primary-600'
                            : 'text-gray-700 hover:text-primary-600'
                        }`}
                      >
                        Admin
                      </Link>
                    )}
                    <button
                      onClick={handleSignOut}
                      className="btn btn-secondary text-sm"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/auth/signin" className="btn btn-secondary text-sm">
                      Sign In
                    </Link>
                    <Link href="/auth/signup" className="btn btn-primary text-sm">
                      Sign Up
                    </Link>
                  </>
                )}
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <MobileMenu
              user={user}
              isAdmin={isAdmin}
              userRole={userRole}
              loading={loading}
              onSignOut={handleSignOut}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}

// Simple mobile menu component
function MobileMenu({
  user,
  isAdmin,
  userRole,
  loading,
  onSignOut,
}: {
  user: User | null;
  isAdmin: boolean;
  userRole: UserRole | null;
  loading: boolean;
  onSignOut: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
      >
        <svg
          className="h-6 w-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isOpen ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
          <Link
            href="/"
            className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          
          {/* Show Find Teachers only for students or non-logged-in users */}
          {(!user || userRole === 'student') && (
            <Link
              href="/search"
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
              onClick={() => setIsOpen(false)}
            >
              Find Teachers
            </Link>
          )}
          
          {!loading && user && (
            <>
              {/* Show My Profile only for teachers */}
              {userRole === 'teacher' && (
                <Link
                  href="/teacher/profile"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  My Profile
                </Link>
              )}
              {isAdmin && (
                <Link
                  href="/admin"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setIsOpen(false)}
                >
                  Admin
                </Link>
              )}
              <button
                onClick={() => {
                  onSignOut();
                  setIsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                Sign Out
              </button>
            </>
          )}
          {!loading && !user && (
            <>
              <Link
                href="/auth/signin"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                Sign In
              </Link>
              <Link
                href="/auth/signup"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                onClick={() => setIsOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
