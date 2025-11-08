# ✅ Setup Checklist - Failed to Fetch সমাধান

## Step 1: নতুন Supabase Project তৈরি করেছেন?

যদি করে থাকেন, তাহলে নিচের তথ্যগুলো collect করুন:

### Supabase Dashboard থেকে যা নিতে হবে:

1. **Project Settings → API** এ যান
2. এই ৩টা জিনিস copy করুন:

```
Project URL: https://YOUR-NEW-PROJECT-ID.supabase.co
anon public key: eyJhbGciOiJIUzI1NiIsInR5cC...
service_role key: eyJhbGciOiJIUzI1NiIsInR5cC... (click Reveal to see)
```

---

## Step 2: `.env.local` File আপডেট করুন

আপনার project root এ `.env.local` file খুলুন এবং এভাবে লিখুন:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-NEW-PROJECT-ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...আপনার-নতুন-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...আপনার-নতুন-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3002
```

**গুরুত্বপূর্ণ:**
- URL এর শেষে কোন `/` (slash) দেবেন না
- Keys সম্পূর্ণ copy করুন (ছোট না করে)

---

## Step 3: Dev Server Restart করুন

Terminal এ:

```bash
# যদি server চালু থাকে তাহলে stop করুন (Ctrl+C)
# তারপর আবার চালান:
npm run dev
```

Server চালু হলে দেখবেন কোন port এ চলছে (3000, 3001, or 3002)

---

## Step 4: Connection Test করুন

Browser এ যান:
```
http://localhost:3002/test-connection
```
(আপনার server যে port এ চলছে সেটা use করুন)

**"Test Connection" বাটনে ক্লিক করুন**

### যদি ✅ SUCCESS দেখায়:
- আপনার Supabase connection কাজ করছে!
- এখন `/auth/signup` এ গিয়ে sign up করে দেখুন

### যদি ❌ FAILED দেখায়:
নিচের জিনিসগুলো check করুন:

---

## Troubleshooting (যদি এখনও Failed to Fetch আসে)

### Check 1: Supabase Project Active আছে কি?

1. Supabase Dashboard খুলুন: https://supabase.com/dashboard/projects
2. আপনার project select করুন
3. দেখুন status কি:
   - **Paused** → "Restore Project" বাটনে click করুন
   - **Active** → ভালো, পরের step এ যান

### Check 2: Project URL সঠিক আছে কি?

Terminal এ এই command চালান:

```bash
grep NEXT_PUBLIC_SUPABASE_URL .env.local
```

Output এ যে URL দেখাবে সেটা Supabase Dashboard এর সাথে মিলছে কি?

### Check 3: Environment Variables Load হচ্ছে কি?

Test connection page এ **"Environment Variables"** section দেখুন।
দেখবেন আপনার URL সঠিক দেখাচ্ছে কি না।

### Check 4: Browser থেকে Direct Test

Browser console (F12 চাপুন) খুলে এই command paste করুন:

```javascript
fetch('https://YOUR-PROJECT-ID.supabase.co/auth/v1/health')
  .then(r => r.json())
  .then(console.log)
  .catch(console.error);
```

(YOUR-PROJECT-ID এর জায়গায় আপনার actual project ID দিন)

**যদি এটাও fail করে:**
- আপনার Supabase project সত্যিই unreachable
- হয়তো project create হতে time লাগছে (2-3 মিনিট wait করুন)
- অথবা network/firewall issue

### Check 5: Network/Firewall Issue?

অন্য কোন network (যেমন mobile hotspot) থেকে try করুন।
অথবা VPN চালু করে দেখুন।

---

## যদি কিছুই কাজ না করে

একদম নতুন করে শুরু করুন:

### 1. নতুন Supabase Project বানান
- https://supabase.com/dashboard/projects
- "New Project" click করুন
- Name: `teacher-khuji-v2`
- Region: **Singapore** select করুন (Bangladesh এর কাছাকাছি)
- Database password দিন এবং save করে রাখুন
- "Create Project" click করুন
- **3-5 মিনিট wait করুন** project fully ready হতে

### 2. Project Active হওয়ার পরে
- Settings → API তে যান
- URL এবং keys copy করুন
- `.env.local` update করুন
- Dev server restart করুন
- `/test-connection` এ test করুন

---

## Database Setup (যদি নতুন project বানান)

নতুন project এ database tables নেই। তাই setup করতে হবে:

1. Supabase Dashboard → SQL Editor
2. `supabase/schema.sql` file এর content copy করুন
3. SQL Editor তে paste করে Run করুন
4. তারপর `supabase/policies.sql` এর content copy করে Run করুন

---

## এখনও সমস্যা?

আমাকে বলুন:
1. `/test-connection` page এ কি error দেখাচ্ছে? (screenshot নিয়ে দেখান)
2. আপনার `.env.local` এর URL কি? (শুধু project ID টা বলুন)
3. Supabase dashboard এ project status কি দেখাচ্ছে?
