// Quick Supabase connection test
// Run: node test-supabase.js

require('dotenv').config({ path: '.env.local' });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log('Testing Supabase connection...\n');
console.log('URL:', url);
console.log('Anon Key:', key ? `${key.substring(0, 20)}...` : 'MISSING');

if (!url || !key) {
  console.error('\n❌ Missing environment variables in .env.local');
  process.exit(1);
}

fetch(`${url}/auth/v1/health`)
  .then(async (res) => {
    console.log('\n✅ Health check status:', res.status);
    const data = await res.json();
    console.log('Response:', data);
  })
  .catch((err) => {
    console.error('\n❌ Connection failed:', err.message);
    console.error('This means the Supabase URL is unreachable.');
  });
