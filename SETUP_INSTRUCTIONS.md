# Quick Setup Instructions - Role-Based System

## ⚡ Quick Start (5 Minutes)

### Step 1: Run Database Migration
Execute this SQL in your Supabase SQL Editor:

```sql
-- Run the contents of supabase/add-user-roles.sql
```

Or via command line:
```bash
psql -h your-supabase-host -d postgres -f supabase/add-user-roles.sql
```

### Step 2: Install Dependencies (if needed)
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Test the System

#### Test as Student:
1. Go to http://localhost:3000/auth/signup
2. Select "Student" role (🎓 icon)
3. Sign up with email or Google
4. You should be redirected to `/search`
5. Check navigation - should show "Find Teachers"

#### Test as Teacher:
1. Open incognito/private window
2. Go to http://localhost:3000/auth/signup
3. Select "Teacher" role (👨‍🏫 icon)
4. Sign up with email or Google
5. You should be redirected to `/teacher/profile/create`
6. Check navigation - should show "My Profile"

---

## 🔍 Verify Everything Works

### ✅ Database Check
```sql
-- In Supabase SQL Editor, verify the column exists:
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'profiles' 
AND column_name = 'user_role';

-- Should return: user_role | USER-DEFINED (user_role enum)
```

### ✅ User Roles Check
```sql
-- Check users and their roles:
SELECT id, email, user_role, created_at 
FROM profiles 
ORDER BY created_at DESC 
LIMIT 10;
```

---

## 🐛 Common Issues & Fixes

### Issue: "Column user_role does not exist"
**Fix**: Run the database migration in `supabase/add-user-roles.sql`

### Issue: Role not being set during signup
**Fix**: 
1. Check browser console for errors
2. Verify Supabase connection is working
3. Check that the trigger function is created:
```sql
SELECT proname FROM pg_proc WHERE proname = 'handle_new_user';
```

### Issue: Navigation not showing correct links
**Fix**: 
1. Clear browser cache and cookies
2. Sign out and sign in again
3. Check browser console for auth errors

### Issue: Access control not working
**Fix**:
1. Verify user has a role in database
2. Check `getUserRole()` function is working
3. Review browser console for async errors

---

## 📱 Mobile Testing

### Using Chrome DevTools:
1. Open DevTools (F12)
2. Click device toolbar (Ctrl+Shift+M)
3. Test these devices:
   - iPhone SE (375px)
   - iPad (768px)
   - Desktop (1920px)

### Using Real Device:
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Start dev server: `npm run dev`
3. On mobile, visit: `http://YOUR_IP:3000`

---

## 🚀 Production Deployment

### Before Deploying:
- [x] Run database migration on production Supabase
- [x] Test signup flow
- [x] Test role-based navigation
- [x] Test responsive design
- [x] Check all pages load correctly

### Environment Variables:
Ensure these are set in production:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Deployment Commands:
```bash
# Build the project
npm run build

# Test production build locally
npm run start

# Deploy to Vercel (if using Vercel)
vercel --prod
```

---

## 📊 Monitoring After Deployment

### Check These Metrics:
1. **Signup Success Rate**: Are users able to select roles and sign up?
2. **Role Distribution**: How many teachers vs students?
3. **Access Denials**: Are students trying to access teacher pages?
4. **Mobile Usage**: Check responsive design on actual traffic

### Helpful Queries:
```sql
-- Role distribution
SELECT user_role, COUNT(*) as count 
FROM profiles 
GROUP BY user_role;

-- Recent signups
SELECT email, user_role, created_at 
FROM profiles 
WHERE created_at > NOW() - INTERVAL '24 hours'
ORDER BY created_at DESC;

-- Teachers with profiles
SELECT p.email, tp.display_name, tp.is_verified
FROM profiles p
JOIN teacher_profiles tp ON p.id = tp.user_id
WHERE p.user_role = 'teacher';
```

---

## 🎯 Key Features to Test

### Role Selection
- [ ] Both role cards are clickable
- [ ] Selected role is highlighted
- [ ] Role persists through OAuth flow
- [ ] Role is stored in database

### Navigation
- [ ] Students see "Find Teachers"
- [ ] Teachers see "My Profile"
- [ ] Mobile menu works
- [ ] Active page is highlighted

### Access Control
- [ ] Students can't access `/teacher/profile/create`
- [ ] Teachers can access their profile
- [ ] Non-logged users are redirected to signin

### Responsive Design
- [ ] All pages work on mobile (375px)
- [ ] Layout doesn't break on tablet (768px)
- [ ] Desktop view is optimal (1920px)
- [ ] No horizontal scrolling

---

## 📞 Need Help?

### Check These First:
1. Browser console for JavaScript errors
2. Network tab for failed API calls
3. Supabase logs for database errors
4. `ROLE_BASED_IMPLEMENTATION.md` for detailed docs

### Debug Mode:
Add this to test role detection:
```typescript
// In any component
useEffect(() => {
  getUserRole(userId).then(role => {
    console.log('Current user role:', role);
  });
}, [userId]);
```

---

## ✅ Setup Complete Checklist

After completing setup, verify:
- [ ] Database migration successful
- [ ] Can sign up as Student
- [ ] Can sign up as Teacher
- [ ] Navigation shows correct links per role
- [ ] Teacher profile creation restricted to teachers
- [ ] Search page accessible to students
- [ ] All pages are responsive on mobile
- [ ] OAuth (Google) signup works with roles

**All checked? You're ready to go! 🎉**
