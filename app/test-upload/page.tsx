'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

export default function TestUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<string>('');
  const [uploading, setUploading] = useState(false);

  const testUpload = async () => {
    if (!file) {
      setResult('❌ Please select a file first');
      return;
    }

    setUploading(true);
    setResult('Testing upload...\n');

    try {
      // Check if user is authenticated
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError || !user) {
        setResult(`❌ NOT AUTHENTICATED\n\nError: ${userError?.message || 'No user found'}\n\nPlease sign in first!`);
        setUploading(false);
        return;
      }

      setResult(prev => prev + `✅ User authenticated: ${user.email}\n\n`);

      // Try to upload
      const fileName = `test-${Date.now()}.${file.name.split('.').pop()}`;
      setResult(prev => prev + `Uploading to bucket: teacher-profiles\nFile name: ${fileName}\n\n`);

      const { data, error: uploadError } = await supabase.storage
        .from('teacher-profiles')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        setResult(prev => prev + `❌ UPLOAD FAILED!\n\nError: ${uploadError.message}\n\nDetails: ${JSON.stringify(uploadError, null, 2)}`);
        setUploading(false);
        return;
      }

      setResult(prev => prev + `✅ UPLOAD SUCCESS!\n\nPath: ${data.path}\n\n`);

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('teacher-profiles')
        .getPublicUrl(fileName);

      setResult(prev => prev + `✅ Public URL generated:\n${publicUrl}\n\n`);

      // Try to verify the file exists
      const { data: listData, error: listError } = await supabase.storage
        .from('teacher-profiles')
        .list();

      if (listError) {
        setResult(prev => prev + `⚠️ Could not list files: ${listError.message}\n`);
      } else {
        setResult(prev => prev + `✅ Bucket contains ${listData?.length || 0} files\n`);
      }

    } catch (error: any) {
      setResult(prev => prev + `❌ UNEXPECTED ERROR:\n\n${error.message}\n\n${JSON.stringify(error, null, 2)}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="card">
          <h1 className="text-2xl font-bold mb-4">🧪 Upload Test Page</h1>
          <p className="text-gray-600 mb-6">
            Test if file upload to Supabase Storage is working correctly.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Select an image file:
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="input"
              />
              {file && (
                <p className="text-sm text-gray-500 mt-2">
                  Selected: {file.name} ({(file.size / 1024).toFixed(2)} KB)
                </p>
              )}
            </div>

            <button
              onClick={testUpload}
              disabled={uploading || !file}
              className="btn btn-primary w-full"
            >
              {uploading ? 'Testing Upload...' : 'Test Upload'}
            </button>

            {result && (
              <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm whitespace-pre-wrap">
                {result}
              </div>
            )}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-2">Before testing:</h3>
            <ol className="list-decimal list-inside text-sm space-y-1">
              <li>Make sure you're signed in</li>
              <li>Bucket 'teacher-profiles' exists in Supabase</li>
              <li>Bucket is set to Public</li>
              <li>Policies are created (upload, read, delete, update)</li>
            </ol>
          </div>

          <div className="mt-4 text-center">
            <a href="/auth/signin" className="text-blue-600 hover:underline">
              Not signed in? Sign in here
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
