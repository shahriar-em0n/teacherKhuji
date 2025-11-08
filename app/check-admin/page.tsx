'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { isUserAdmin } from '@/lib/auth';

export default function CheckAdminPage() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminData, setAdminData] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      // Get current user
      const { data: { user: currentUser }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !currentUser) {
        setError('Not signed in');
        setLoading(false);
        return;
      }

      setUser(currentUser);

      // Check if admin using function
      const adminStatus = await isUserAdmin(currentUser.id);
      setIsAdmin(adminStatus);

      // Get admin data directly
      const { data, error: adminError } = await supabase
        .from('admins')
        .select('*')
        .eq('user_id', currentUser.id);

      if (adminError) {
        setError(`Admin query error: ${adminError.message}`);
      } else {
        setAdminData(data);
      }

      setLoading(false);
    } catch (err: any) {
      setError(`Exception: ${err.message}`);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold mb-2">🔍 Admin Status Checker</h1>
          <p className="text-gray-600 mb-8">
            Check if you have admin access
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              <strong>Error:</strong> {error}
            </div>
          )}

          {!user ? (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg">
              ⚠️ You are not signed in. <a href="/auth/signin" className="underline font-semibold">Sign in here</a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Admin Status */}
              <div className={`border-2 rounded-lg p-6 ${isAdmin ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'}`}>
                <h2 className="text-2xl font-bold mb-2">
                  {isAdmin ? '✅ You ARE an Admin!' : '❌ You are NOT an Admin'}
                </h2>
                <p className="text-gray-700">
                  {isAdmin 
                    ? 'You should see the "Admin" link in the header after refreshing.' 
                    : 'You need to be added to the admins table first.'}
                </p>
              </div>

              {/* User Info */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3">👤 Your User Info:</h3>
                <div className="space-y-2 font-mono text-sm">
                  <div>
                    <span className="text-gray-600">Email:</span> 
                    <span className="ml-2 font-semibold">{user.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">User ID:</span>
                    <div className="mt-1 bg-white p-2 rounded border break-all">
                      {user.id}
                    </div>
                  </div>
                </div>
              </div>

              {/* Admin Table Data */}
              <div className="bg-gray-50 border border-gray-300 rounded-lg p-6">
                <h3 className="font-semibold text-lg mb-3">🗄️ Admin Table Data:</h3>
                {adminData && adminData.length > 0 ? (
                  <div className="bg-white p-4 rounded border">
                    <pre className="text-sm overflow-x-auto">
                      {JSON.stringify(adminData, null, 2)}
                    </pre>
                  </div>
                ) : (
                  <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded">
                    ⚠️ No admin record found for your user ID
                  </div>
                )}
              </div>

              {/* Next Steps */}
              {!isAdmin && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-3">📋 To Become Admin:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Go to <a href="/make-admin" className="text-blue-600 underline">Make Admin page</a></li>
                    <li>Enter your email: <strong>{user.email}</strong></li>
                    <li>Copy the generated SQL</li>
                    <li>Run it in Supabase SQL Editor</li>
                    <li>Come back here and click "Refresh" button below</li>
                  </ol>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={checkAdminStatus}
                  className="btn btn-primary"
                >
                  🔄 Refresh Status
                </button>
                <a href="/make-admin" className="btn btn-secondary">
                  Make Admin
                </a>
                {isAdmin && (
                  <a href="/admin" className="btn btn-primary">
                    Go to Admin Dashboard →
                  </a>
                )}
                <a href="/" className="btn btn-secondary">
                  Home
                </a>
              </div>

              {/* SQL to Add Yourself */}
              {!isAdmin && (
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                  <p className="text-sm text-gray-400 mb-2">Quick SQL (copy & run in Supabase):</p>
                  <pre className="text-sm overflow-x-auto">
{`-- Add yourself as admin
INSERT INTO admins (user_id)
VALUES ('${user.id}')
ON CONFLICT (user_id) DO NOTHING;

-- Verify
SELECT * FROM admins WHERE user_id = '${user.id}';`}
                  </pre>
                  <button
                    onClick={() => {
                      const sql = `INSERT INTO admins (user_id) VALUES ('${user.id}') ON CONFLICT (user_id) DO NOTHING;`;
                      navigator.clipboard.writeText(sql);
                      alert('SQL copied to clipboard!');
                    }}
                    className="mt-3 btn btn-sm btn-secondary"
                  >
                    Copy SQL
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
