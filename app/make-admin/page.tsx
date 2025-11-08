'use client';

import { useState } from 'react';

export default function MakeAdminPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    if (!email.trim()) {
      setError('Please enter an email');
      setLoading(false);
      return;
    }

    // Simple method: Generate SQL
    const sql = `
-- Add admin by email
INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email = '${email.trim().toLowerCase()}'
ON CONFLICT (user_id) DO NOTHING;

-- Verify
SELECT u.email, a.created_at 
FROM admins a 
JOIN auth.users u ON a.user_id = u.id 
WHERE u.email = '${email.trim().toLowerCase()}';
`;

    setMessage('✅ Copy this SQL and run it in Supabase SQL Editor:\n\n' + sql);
    setLoading(false);
  };

  const copySQL = () => {
    const sql = `INSERT INTO admins (user_id) SELECT id FROM auth.users WHERE email = '${email.trim().toLowerCase()}' ON CONFLICT (user_id) DO NOTHING;`;
    navigator.clipboard.writeText(sql);
    setMessage('✅ SQL copied to clipboard! Paste it in Supabase SQL Editor and run.');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold mb-2">👑 Make Someone Admin</h1>
          <p className="text-gray-600 mb-8">
            Enter an email address to generate SQL for making them admin
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="user@example.com"
                disabled={loading}
              />
              <p className="text-sm text-gray-500 mt-1">
                The user must have signed up first
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading || !email.trim()}
            >
              {loading ? 'Generating...' : 'Generate SQL'}
            </button>
          </form>

          {message && (
            <div className="mt-6 space-y-4">
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold mb-2">✅ SQL Generated!</p>
                    <p className="text-sm">Copy the SQL below and run it in Supabase SQL Editor</p>
                  </div>
                  <button
                    onClick={copySQL}
                    className="btn btn-sm btn-secondary ml-4"
                  >
                    Copy SQL
                  </button>
                </div>
              </div>

              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg">
                <pre className="text-sm whitespace-pre-wrap break-all">
{`-- Add ${email} as admin
INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email = '${email.trim().toLowerCase()}'
ON CONFLICT (user_id) DO NOTHING;

-- Verify it worked
SELECT u.email, a.created_at 
FROM admins a 
JOIN auth.users u ON a.user_id = u.id 
WHERE u.email = '${email.trim().toLowerCase()}';`}
                </pre>
              </div>

              <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg">
                <p className="font-semibold mb-2">📋 Next Steps:</p>
                <ol className="text-sm space-y-1 list-decimal list-inside">
                  <li>Click "Copy SQL" button above</li>
                  <li>Go to <a href="https://supabase.com/dashboard" target="_blank" className="underline font-semibold">Supabase Dashboard</a></li>
                  <li>Click <strong>SQL Editor</strong> in sidebar</li>
                  <li>Paste the SQL and click <strong>Run</strong></li>
                  <li>Tell the user to sign out and sign in again</li>
                  <li>They'll see "Admin" link in the header! 🎉</li>
                </ol>
              </div>
            </div>
          )}

          {error && (
            <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          {/* Quick Examples */}
          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-semibold mb-3">💡 Quick Examples</h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Add yourself:</p>
                <code className="text-sm bg-gray-900 text-gray-100 px-3 py-1 rounded">
                  Enter your own email
                </code>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Add multiple admins at once:</p>
                <pre className="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto">
{`INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email IN (
  'admin1@example.com',
  'admin2@example.com',
  'admin3@example.com'
)
ON CONFLICT (user_id) DO NOTHING;`}
                </pre>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">View all admins:</p>
                <pre className="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto">
{`SELECT u.email, a.created_at 
FROM admins a 
JOIN auth.users u ON a.user_id = u.id 
ORDER BY a.created_at DESC;`}
                </pre>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Remove admin access:</p>
                <pre className="text-sm bg-gray-900 text-gray-100 p-3 rounded overflow-x-auto">
{`DELETE FROM admins 
WHERE user_id IN (
  SELECT id FROM auth.users 
  WHERE email = 'user@example.com'
);`}
                </pre>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="mt-8 flex gap-4">
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              className="btn btn-primary"
            >
              Open Supabase Dashboard →
            </a>
            <a
              href="/"
              className="btn btn-secondary"
            >
              Back to Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
