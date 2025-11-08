# Quick Start Guide - TeacherKhuji

Get up and running in 15 minutes!

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier is fine)
- Git installed

## Step 1: Clone and Install (2 minutes)

```bash
cd teacher-khuji
npm install
```

## Step 2: Create Supabase Project (3 minutes)

1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Choose an organization
4. Enter project details:
   - Name: `teacher-khuji`
   - Database Password: (save this!)
   - Region: Choose closest to you
5. Click "Create new project"
6. Wait for provisioning (2-3 minutes)

## Step 3: Set Up Database (5 minutes)

1. In Supabase dashboard, click "SQL Editor" in the left sidebar
2. Click "New Query"
3. Copy ALL contents from `supabase/schema.sql`
4. Paste into the SQL Editor
5. Click "Run" (bottom right)
6. Wait for success message ✓

7. Click "New Query" again
8. Copy ALL contents from `supabase/policies.sql`
9. Paste into the SQL Editor
10. Click "Run"
11. Wait for success message ✓

## Step 4: Create Storage Bucket (2 minutes)

1. Click "Storage" in the left sidebar
2. Click "Create a new bucket"
3. Bucket name: `profile-photos`
4. Make it PUBLIC: Toggle "Public bucket" ON
5. Click "Create bucket"
6. Click on `profile-photos` bucket
7. Click "Policies" tab
8. Add these policies:
   - INSERT: `authenticated` users can insert
   - SELECT: `public` can select (view)

Quick SQL for storage policies (run in SQL Editor):
```sql
-- Allow authenticated users to upload
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'profile-photos');

-- Allow public to view
CREATE POLICY "Allow public to view"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'profile-photos');
```

## Step 5: Get API Keys (1 minute)

1. Click "Settings" (gear icon) in the left sidebar
2. Click "API" under Project Settings
3. Copy these values:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public**: Your anon key
   - **service_role**: Your service role key (keep secret!)

## Step 6: Configure Environment (1 minute)

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Step 7: Start Development Server (1 minute)

```bash
npm run dev
```

Open http://localhost:3000 in your browser!

## Step 8: Create Your First Admin User (2 minutes)

1. In the browser, click "Sign Up"
2. Enter email: `admin@example.com` (use your real email)
3. Enter password: `YourSecurePassword123!`
4. Click "Sign Up"

5. Back in Supabase dashboard, go to "Authentication" → "Users"
6. Find your new user and copy the User UID

7. In SQL Editor, run:
```sql
INSERT INTO public.admins (user_id)
VALUES ('paste-your-user-uid-here');
```

8. Sign out and sign back in
9. You'll now see "Admin" in the navigation!

## Step 9: Create a Test Teacher (Optional)

1. Sign up with a different email OR use the admin account
2. Fill out the teacher profile form
3. Upload a test photo
4. Submit

5. As admin, go to /admin
6. Verify the teacher
7. Now the teacher appears in search!

## 🎉 You're Done!

### Test the App

✅ **Homepage**: http://localhost:3000
✅ **Search**: http://localhost:3000/search
✅ **Admin**: http://localhost:3000/admin

### Common Issues

**"Missing environment variables"**
- Make sure `.env.local` exists with all 4 variables
- Restart dev server: Ctrl+C, then `npm run dev`

**"Failed to load profile"**
- Check that schema.sql and policies.sql both ran successfully
- Look at Supabase logs for errors

**"Image upload fails"**
- Make sure `profile-photos` bucket is created and public
- Check storage policies are set

**"Can't access admin dashboard"**
- Make sure you inserted your user_id into admins table
- Check the user_id is correct (no typos)

## Next Steps

- Read `README.md` for full documentation
- Check `DEPLOYMENT_CHECKLIST.md` for deploying to production
- Use `MANUAL_QA_CHECKLIST.md` to test all features

## Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm start               # Run production build

# Testing
npm test                # Run unit tests
npm run test:watch      # Run tests in watch mode
npm run test:e2e        # Run Playwright tests

# Code Quality
npm run lint            # Run ESLint
npm run type-check      # Check TypeScript types
```

## File Structure Quick Reference

```
📁 app/
  ├── api/          → API routes
  ├── auth/         → Sign in/up pages
  ├── search/       → Search page
  ├── teacher/      → Teacher profile pages
  ├── teachers/     → Public teacher pages
  └── admin/        → Admin dashboard

📁 components/      → Reusable components
📁 lib/            → Utilities & helpers
📁 supabase/       → SQL files
```

## Getting Help

- **README.md**: Full documentation
- **Troubleshooting**: See README.md → Troubleshooting section
- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs

---

Happy coding! 🚀
