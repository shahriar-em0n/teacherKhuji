# TeacherKhuji - Find Your Perfect Teacher

A production-ready web application built with Next.js, TailwindCSS, and Supabase that connects students with qualified teachers across Bangladesh.

## 🌟 Features

- **Teacher Profiles**: Complete profile creation with photo upload, experience, subjects, and rates
- **Advanced Search**: Full-text search with filters by subject, class, location, and online availability
- **Contact System**: Students can send contact requests with rate limiting (1 request per teacher per 24 hours)
- **Admin Dashboard**: Verify, manage, activate/deactivate teacher profiles
- **Authentication**: Secure email/password authentication via Supabase Auth
- **RLS Security**: Row Level Security policies protect all data
- **Responsive Design**: Beautiful, mobile-friendly UI with TailwindCSS
- **Image Upload**: Profile photo upload to Supabase Storage with validation
- **WhatsApp Integration**: Direct WhatsApp contact buttons
- **Performance**: Optimized with proper indexing (GIN indexes for array searches)

## 📋 Prerequisites

- Node.js 18+ and npm
- A Supabase account and project
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd teacher-khuji
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

#### Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be provisioned

#### Run Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the contents of `supabase/schema.sql`
3. Paste and run it in the SQL Editor
4. Copy the contents of `supabase/policies.sql`
5. Paste and run it in the SQL Editor

#### Create Storage Bucket

1. Go to **Storage** in your Supabase dashboard
2. Create a new bucket named `profile-photos`
3. Make it **public** (Settings → Make bucket public)

#### Get API Keys

1. Go to **Settings** → **API**
2. Copy your project URL
3. Copy your `anon` key (public)
4. Copy your `service_role` key (keep this secret!)

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

⚠️ **IMPORTANT**: Never commit `.env.local` to version control. The `service_role` key has full database access.

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 👨‍💼 Creating an Admin User

Admin users must be added manually to the database:

1. Sign up a regular user account through the app
2. Get the user's ID from the Supabase dashboard (**Authentication** → **Users**)
3. Run this SQL in the **SQL Editor**:

```sql
INSERT INTO public.admins (user_id)
VALUES ('paste-user-id-here');
```

4. Sign out and sign back in
5. You'll now see the "Admin" link in the navigation

## 🧪 Running Tests

### Unit Tests

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

### End-to-End Tests

Install Playwright browsers (first time only):

```bash
npx playwright install
```

Run e2e tests:

```bash
npm run test:e2e
```

Run e2e tests with UI:

```bash
npm run test:e2e:ui
```

## 📦 Building for Production

```bash
npm run build
```

Test production build locally:

```bash
npm start
```

## 🚢 Deployment to Vercel

### Prerequisites

- Vercel account ([https://vercel.com](https://vercel.com))
- GitHub repository with your code

### Deploy Steps

1. **Push to GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   - In Vercel project settings, go to **Environment Variables**
   - Add all variables from your `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `SUPABASE_SERVICE_ROLE_KEY`
     - `NEXT_PUBLIC_APP_URL` (set to your Vercel URL)

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Your app will be live at `https://your-project.vercel.app`

### Post-Deployment

1. Update `NEXT_PUBLIC_APP_URL` in Vercel environment variables to your production URL
2. Redeploy if needed
3. Test all functionality on production

## 📁 Project Structure

```
teacher-khuji/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes
│   │   ├── admin/                # Admin APIs (protected)
│   │   ├── contact/              # Contact request API
│   │   └── search/               # Search API
│   ├── admin/                    # Admin dashboard pages
│   ├── auth/                     # Authentication pages
│   │   ├── signin/
│   │   └── signup/
│   ├── search/                   # Search page
│   ├── teacher/                  # Teacher profile pages
│   │   └── profile/
│   │       ├── create/
│   │       └── edit/
│   ├── teachers/[id]/            # Teacher detail page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/                   # Reusable components
│   ├── ContactRequestForm.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── TeacherCard.tsx
├── e2e/                          # Playwright e2e tests
│   └── teacher-flow.spec.ts
├── lib/                          # Utilities and helpers
│   ├── auth.ts                   # Auth helpers
│   ├── constants.ts              # App constants
│   ├── serverSupabase.ts         # Server-side Supabase (service role)
│   ├── supabaseClient.ts         # Client-side Supabase
│   ├── types.ts                  # TypeScript types
│   └── validation.ts             # Validation functions
├── supabase/                     # Supabase SQL files
│   ├── schema.sql                # Database schema
│   └── policies.sql              # RLS policies
├── __tests__/                    # Jest unit tests
│   └── validation.test.ts
├── .env.example                  # Example environment variables
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── playwright.config.ts          # Playwright configuration
├── tailwind.config.ts            # Tailwind configuration
└── tsconfig.json                 # TypeScript configuration
```

## 🔒 Security Features

- **Row Level Security (RLS)**: All database tables protected
- **Service Role Key**: Only used server-side, never exposed to client
- **Input Validation**: Client-side and server-side validation
- **XSS Prevention**: Text sanitization for user inputs
- **Rate Limiting**: Contact requests limited to prevent spam
- **Image Upload Validation**: File type and size checks
- **Secure Headers**: Security headers configured in `next.config.js`

## 🐛 Troubleshooting

### Common Issues

#### 1. "Missing Supabase environment variables"

**Cause**: Environment variables not set or incorrect

**Fix**:
- Verify `.env.local` exists and has correct values
- Restart development server after changing env vars
- Check Supabase dashboard for correct API keys

#### 2. "Failed to load profile" or "Teacher not found"

**Cause**: Database tables not created or RLS policies blocking access

**Fix**:
- Run `supabase/schema.sql` in Supabase SQL Editor
- Run `supabase/policies.sql` in Supabase SQL Editor
- Check Supabase logs for error details

#### 3. Profile photo upload fails

**Cause**: Storage bucket not configured correctly

**Fix**:
- Go to Supabase Storage
- Create bucket named `profile-photos`
- Make bucket public
- Ensure bucket policies allow uploads

#### 4. Search returns no results

**Cause**: No verified teachers or index not created

**Fix**:
- Create a teacher profile
- Mark teacher as verified using admin dashboard
- Verify GIN indexes were created in schema.sql

#### 5. Admin dashboard shows "Forbidden"

**Cause**: User not added to admins table

**Fix**:
```sql
-- Get user ID from Supabase Auth → Users
INSERT INTO public.admins (user_id)
VALUES ('your-user-id-here');
```

#### 6. "Too many requests" error on contact

**Cause**: Rate limiting activated (24-hour cooldown)

**Fix**:
- Wait 24 hours, or
- For testing, delete old requests:
```sql
DELETE FROM public.contact_requests
WHERE student_phone = 'your-test-phone';
```

#### 7. TypeScript errors in development

**Cause**: Missing types or outdated packages

**Fix**:
```bash
npm install
npm run type-check
```

#### 8. Build fails on Vercel

**Cause**: Missing environment variables or build errors

**Fix**:
- Check Vercel build logs
- Verify all environment variables are set in Vercel
- Test build locally: `npm run build`
- Check for TypeScript errors: `npm run type-check`

### Database Issues

#### Reset Database (Development Only)

⚠️ **WARNING**: This will delete all data!

```sql
-- Drop all tables
DROP TABLE IF EXISTS public.contact_requests CASCADE;
DROP TABLE IF EXISTS public.teacher_profiles CASCADE;
DROP TABLE IF EXISTS public.admins CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

-- Re-run schema.sql and policies.sql
```

### Performance Issues

If search is slow:

1. Verify indexes were created:
```sql
SELECT indexname FROM pg_indexes
WHERE tablename = 'teacher_profiles';
```

2. Rebuild indexes if needed:
```sql
REINDEX TABLE public.teacher_profiles;
```

## 📝 Manual QA Checklist

Use this checklist for your first manual QA pass:

### Authentication
- [ ] Sign up with valid email/password works
- [ ] Sign up with invalid email shows error
- [ ] Sign up with weak password shows error
- [ ] Sign in with correct credentials works
- [ ] Sign in with wrong credentials shows error
- [ ] Sign out works and redirects to home

### Teacher Profile
- [ ] Create profile form validates all required fields
- [ ] Profile photo upload works (JPEG, PNG, WebP)
- [ ] Profile photo size limit (5MB) enforced
- [ ] Invalid file types are rejected
- [ ] Profile appears on "My Profile" page
- [ ] Edit profile updates successfully
- [ ] Cannot change is_verified or is_active as teacher

### Search
- [ ] Search page loads without errors
- [ ] Full-text search returns relevant results
- [ ] Subject filter works
- [ ] Class filter works
- [ ] City filter works
- [ ] Online availability filter works
- [ ] Verified only filter works
- [ ] Pagination works correctly
- [ ] Teacher cards display all information
- [ ] Verified badge shows for verified teachers
- [ ] WhatsApp button opens WhatsApp correctly

### Teacher Detail Page
- [ ] Teacher profile loads correctly
- [ ] All profile information displays
- [ ] WhatsApp button works
- [ ] Contact form validates required fields
- [ ] Contact request submits successfully
- [ ] Success message shows after submission
- [ ] Rate limiting prevents duplicate requests (24 hours)
- [ ] Error message shows for rate-limited requests

### Admin Dashboard
- [ ] Non-admin users cannot access /admin
- [ ] Admin users see admin link in navigation
- [ ] Teachers list loads correctly
- [ ] Filter by unverified works
- [ ] Verify button changes teacher status
- [ ] Unverify button works
- [ ] Activate/deactivate buttons work
- [ ] Delete button works with confirmation
- [ ] Changes reflect immediately in UI

### Responsive Design
- [ ] All pages work on mobile (320px+)
- [ ] All pages work on tablet (768px+)
- [ ] All pages work on desktop (1024px+)
- [ ] Navigation menu works on mobile
- [ ] Forms are usable on mobile
- [ ] Images scale correctly

### Security
- [ ] Service role key not visible in browser DevTools
- [ ] Unauthenticated users cannot create profiles
- [ ] Teachers cannot modify is_verified or is_active
- [ ] Regular users cannot access admin APIs
- [ ] XSS attempts are sanitized
- [ ] SQL injection attempts are prevented (Supabase handles this)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💡 Additional Notes

### Future Enhancements

- Email notifications for contact requests
- Teacher reviews and ratings
- Advanced filtering (price range, availability calendar)
- Direct messaging system
- Payment integration
- Teacher analytics dashboard
- Mobile app (React Native)

### Performance Optimization

- Implement Redis caching for search results
- Add CDN for static assets
- Optimize images with Next.js Image component
- Implement infinite scroll for search results
- Add server-side caching for frequently accessed data

### Monitoring

Consider adding:
- Error tracking (Sentry)
- Analytics (Google Analytics, Plausible)
- Performance monitoring (Vercel Analytics)
- Uptime monitoring (UptimeRobot)

## 📞 Support

For issues and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review Supabase documentation: [https://supabase.com/docs](https://supabase.com/docs)
- Review Next.js documentation: [https://nextjs.org/docs](https://nextjs.org/docs)

---

Built with ❤️ for better education in Bangladesh
