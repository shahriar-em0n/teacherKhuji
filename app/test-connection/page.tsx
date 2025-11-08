'use client';

import { useState } from 'react';

export default function TestConnectionPage() {
  const [result, setResult] = useState('');
  const [testing, setTesting] = useState(false);

  const testConnection = async () => {
    setTesting(true);
    setResult('Testing connection...');

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    
    if (!supabaseUrl) {
      setResult('❌ ERROR: NEXT_PUBLIC_SUPABASE_URL is not set in .env.local\n\nPlease add your Supabase URL to .env.local file.');
      setTesting(false);
      return;
    }

    try {
      const testUrl = `${supabaseUrl}/auth/v1/health`;
      setResult(`Testing: ${testUrl}\n\nPlease wait...`);
      
      const response = await fetch(testUrl);
      const data = await response.json();
      setResult(`✅ SUCCESS! Supabase is reachable.\n\nURL: ${supabaseUrl}\nStatus: ${response.status}\nResponse: ${JSON.stringify(data, null, 2)}`);
    } catch (error: any) {
      setResult(`❌ FAILED! Cannot reach Supabase.\n\nURL: ${supabaseUrl}\nError: ${error.message}\n\nThis means your Supabase project is not accessible from the browser.\n\nPossible causes:\n1. Wrong URL in .env.local\n2. Project is paused or deleted\n3. Network/firewall blocking access`);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
          <p className="text-gray-600 mb-6">
            Click the button below to test if your browser can reach your Supabase project.
          </p>

          <button
            onClick={testConnection}
            disabled={testing}
            className="btn btn-primary mb-6"
          >
            {testing ? 'Testing...' : 'Test Connection'}
          </button>

          {result && (
            <div className={`p-4 rounded-lg font-mono text-sm whitespace-pre-wrap ${
              result.includes('SUCCESS') 
                ? 'bg-green-50 border border-green-200 text-green-800'
                : result.includes('FAILED')
                ? 'bg-red-50 border border-red-200 text-red-800'
                : 'bg-blue-50 border border-blue-200 text-blue-800'
            }`}>
              {result}
            </div>
          )}

          <div className="mt-8 pt-6 border-t">
            <h2 className="font-semibold mb-3">Environment Variables:</h2>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="font-mono text-gray-500">NEXT_PUBLIC_SUPABASE_URL:</span>
                <span className="font-mono">
                  {process.env.NEXT_PUBLIC_SUPABASE_URL || '❌ NOT SET'}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-mono text-gray-500">NEXT_PUBLIC_SUPABASE_ANON_KEY:</span>
                <span className="font-mono">
                  {process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY 
                    ? '✅ SET (' + process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.substring(0, 20) + '...)'
                    : '❌ NOT SET'
                  }
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
