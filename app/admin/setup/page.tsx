'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useRouter } from 'next/navigation';

export default function AdminSetupPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      router.push('/auth/signin');
      return;
    }

    setUserId(user.id);
    setEmail(user.email || '');

    // Check if already admin
    const { data: adminData } = await supabase
      .from('admins')
      .select('id')
      .eq('user_id', user.id)
      .limit(1);

    setIsAdmin(adminData && adminData.length > 0);
    setLoading(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold mb-2">👑 Admin Setup Guide</h1>
          <p className="text-gray-600 mb-8">
            Follow these steps to make yourself an admin
          </p>

          {isAdmin && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6">
              ✅ You are already an admin! Go to <a href="/admin" className="font-semibold underline">Admin Dashboard</a>
            </div>
          )}

          {/* Current User Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">📋 Your User Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email:
                </label>
                <div className="bg-white border rounded-lg p-3 font-mono text-sm">
                  {email}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  User ID (UUID):
                </label>
                <div className="flex gap-2">
                  <div className="flex-1 bg-white border rounded-lg p-3 font-mono text-sm break-all">
                    {userId}
                  </div>
                  <button
                    onClick={() => copyToClipboard(userId)}
                    className="btn btn-secondary whitespace-nowrap"
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-3">📝 Step 1: Copy Your User ID</h2>
              <p className="text-gray-700">
                Click the "Copy" button above to copy your User ID to clipboard.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">🗄️ Step 2: Open Supabase SQL Editor</h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Go to <a href="https://supabase.com/dashboard" target="_blank" className="text-blue-600 hover:underline">Supabase Dashboard</a></li>
                <li>Select your project</li>
                <li>Click <strong>SQL Editor</strong> in the left sidebar</li>
                <li>Click <strong>New query</strong></li>
              </ol>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">▶️ Step 3: Run This SQL</h2>
              <p className="text-gray-700 mb-3">
                Copy and paste this SQL query into the SQL Editor:
              </p>
              
              <div className="relative">
                <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                  <code>{`-- Add yourself as admin
INSERT INTO admins (user_id)
VALUES ('${userId}')
ON CONFLICT (user_id) DO NOTHING;

-- Verify it worked
SELECT * FROM admins WHERE user_id = '${userId}';`}</code>
                </pre>
                <button
                  onClick={() => copyToClipboard(`INSERT INTO admins (user_id) VALUES ('${userId}') ON CONFLICT (user_id) DO NOTHING;`)}
                  className="absolute top-2 right-2 btn btn-secondary btn-sm"
                >
                  Copy SQL
                </button>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold mb-3">🔄 Step 4: Sign Out & Sign In</h2>
              <p className="text-gray-700 mb-3">
                After running the SQL, you need to refresh your session:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Sign out from this app</li>
                <li>Sign in again</li>
                <li>You'll see "Admin" link in the header!</li>
              </ol>
            </div>
          </div>

          {/* Alternative Method */}
          <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold mb-3">💡 Alternative: Add Admin by Email</h3>
            <p className="text-sm text-gray-700 mb-3">
              If you prefer, you can use this SQL query instead:
            </p>
            <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">
              <code>{`-- Add admin by email
INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email = '${email}'
ON CONFLICT (user_id) DO NOTHING;`}</code>
            </pre>
          </div>

          {/* Quick Links */}
          <div className="mt-8 flex gap-4">
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              className="btn btn-primary"
            >
              Open Supabase Dashboard
            </a>
            <button
              onClick={() => router.refresh()}
              className="btn btn-secondary"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
