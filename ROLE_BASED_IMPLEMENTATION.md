# Role-Based Access Control & Responsive Design Implementation

## Overview
This document outlines the complete implementation of role-based access control (Teacher vs Student) and responsive design improvements for the TeacherKhuji platform.

## 🎯 Implementation Summary

### Database Changes
**File**: `supabase/add-user-roles.sql`

Added a `user_role` column to the `profiles` table with two possible values:
- `teacher` - Users who create and manage teacher profiles
- `student` - Users who search for and contact teachers

**Migration Steps**:
1. Run the SQL migration in your Supabase SQL editor:
```bash
psql -d your_database < supabase/add-user-roles.sql
```

Or execute in Supabase dashboard SQL editor.

---

## 📋 Key Changes by Feature

### 1. User Registration & Role Selection

**Updated Files**:
- `app/auth/signup/page.tsx`
- `app/auth/callback/page.tsx`

**Changes**:
- Added visual role selection during signup (Teacher or Student)
- Role is stored in user metadata during registration
- OAuth (Google) signup now passes role via URL parameters
- Callback page updates user profile with selected role

**User Flow**:
```
Sign Up Page → Select Role (Teacher/Student) → Create Account → 
  → If Teacher: Redirect to /teacher/profile/create
  → If Student: Redirect to /search
```

---

### 2. Role-Based Utilities

**File**: `lib/auth.ts`

**New Functions**:
```typescript
// Get user role from database
getUserRole(userId: string): Promise<UserRole | null>

// Check if user is a teacher
isTeacher(userId: string): Promise<boolean>

// Check if user is a student
isStudent(userId: string): Promise<boolean>

// Get current user with role
getCurrentUserWithRole(): Promise<{ user: any; role: UserRole | null } | null>
```

**Usage Example**:
```typescript
import { getUserRole, isTeacher } from '@/lib/auth';

const role = await getUserRole(userId);
const isTeacherUser = await isTeacher(userId);
```

---

### 3. Navigation & Header Updates

**File**: `components/Header.tsx`

**Role-Based Navigation**:
- **Teachers see**:
  - Home
  - My Profile
  - Admin (if admin)
  - Sign Out

- **Students see**:
  - Home
  - Find Teachers
  - Sign Out

- **Non-logged-in users see**:
  - Home
  - Find Teachers
  - Sign In
  - Sign Up

**Implementation**:
- Header component now fetches and stores user role
- Conditional rendering based on `userRole` state
- Both desktop and mobile menus updated

---

### 4. Page-Level Access Control

#### Teacher Profile Creation
**File**: `app/teacher/profile/create/page.tsx`

**Access Rules**:
- ✅ Only teachers can access
- ❌ Students are redirected to /search with error message
- ❌ Non-logged-in users are redirected to /auth/signin

**Implementation**:
```typescript
useEffect(() => {
  const checkAccess = async () => {
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      router.push('/auth/signin');
      return;
    }

    const role = await getUserRole(user.id);
    if (role !== 'teacher') {
      setGeneralError('Access denied. Only teachers can create profiles.');
      setTimeout(() => router.push('/search'), 2000);
      return;
    }

    setCheckingAccess(false);
  };

  checkAccess();
}, [router]);
```

#### Find Teachers / Search Page
**File**: `app/search/page.tsx`

**Access Rules**:
- ✅ Anyone can view
- ℹ️ Teachers see an informational banner
- ✅ Fully functional for students

**Teacher Banner**:
Shows a blue info box explaining that teachers are viewing a student-facing feature with a link to their profile.

---

### 5. Type Definitions

**File**: `lib/types.ts`

**New Types**:
```typescript
export type UserRole = 'teacher' | 'student';

export interface Profile {
  id: string;
  email: string;
  user_role: UserRole;  // NEW
  created_at: string;
  updated_at: string;
}
```

---

## 🎨 Responsive Design Improvements

### Global Changes
All pages now use a consistent responsive pattern:

```tsx
// Container pattern
<div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
  {/* Content */}
</div>

// Spacing pattern
py-6 sm:py-8 lg:py-12  // Progressive spacing

// Font sizes
text-2xl sm:text-3xl lg:text-4xl  // Progressive scaling
```

### Updated Pages

#### 1. Homepage (`app/page.tsx`)
**Improvements**:
- Hero section: Responsive heading sizes (3xl → 6xl)
- Buttons: Stack vertically on mobile, horizontal on desktop
- Feature grid: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Better padding and spacing across breakpoints

#### 2. Search Page (`app/search/page.tsx`)
**Improvements**:
- Filter grid: Stacks on mobile, 2-3 columns on larger screens
- Teacher cards: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Pagination: Stacks on mobile
- Better form spacing and input sizing

#### 3. Teacher Card (`components/TeacherCard.tsx`)
**Improvements**:
- Profile photo: 14x14 (mobile) → 16x16 (desktop)
- Full-height cards with proper spacing
- Action buttons: Stack on mobile, row on desktop
- WhatsApp button shows text only on larger screens
- Better text truncation and overflow handling

#### 4. Teacher Profile View (`app/teacher/profile/page.tsx`)
**Improvements**:
- Header actions: Stack on mobile
- Info grid: 1 column (mobile) → 2 columns (tablet+)
- Better spacing throughout

#### 5. Signup Page (`app/auth/signup/page.tsx`)
**Improvements**:
- Role selection cards: Full width on mobile
- Better vertical spacing
- Responsive font sizes

---

## 🔒 Access Control Summary

| Feature | Teacher | Student | Guest |
|---------|---------|---------|-------|
| View Homepage | ✅ | ✅ | ✅ |
| Search Teachers | ⚠️ View only | ✅ Full access | ✅ Full access |
| Create Teacher Profile | ✅ | ❌ | ❌ |
| Edit Teacher Profile | ✅ Own only | ❌ | ❌ |
| View Teacher Profile | ✅ | ✅ | ✅ |
| Contact Teachers | ✅ | ✅ | ✅ |
| My Profile Link (Nav) | ✅ | ❌ | ❌ |
| Find Teachers Link (Nav) | ❌ | ✅ | ✅ |

---

## 🚀 Testing Guide

### Test Role-Based Access

#### As a Student:
1. Sign up and select "Student" role
2. You should be redirected to `/search`
3. Navigate using header - you should see "Find Teachers"
4. Try to access `/teacher/profile/create` directly
   - ❌ Should be denied and redirected to `/search`

#### As a Teacher:
1. Sign up and select "Teacher" role
2. You should be redirected to `/teacher/profile/create`
3. Navigate using header - you should see "My Profile"
4. "Find Teachers" link should NOT appear in navigation
5. Can still visit `/search` but will see info banner

### Test Responsive Design

Test on these breakpoints:
- **Mobile**: 375px, 414px (phones)
- **Tablet**: 768px, 1024px (tablets)
- **Desktop**: 1280px, 1920px (desktops)

**Check**:
- ✅ Text is readable at all sizes
- ✅ Buttons are touchable on mobile (min 44px)
- ✅ No horizontal scrolling
- ✅ Cards and grids stack properly
- ✅ Navigation works on mobile
- ✅ Forms are usable on small screens

---

## 📱 Responsive Breakpoints

Following TailwindCSS defaults:
```css
sm:  640px  /* Small tablets and large phones */
md:  768px  /* Tablets */
lg:  1024px /* Small laptops */
xl:  1280px /* Desktops */
2xl: 1536px /* Large desktops */
```

---

## 🔄 Migration Checklist

- [ ] Run database migration: `supabase/add-user-roles.sql`
- [ ] Test signup flow for both roles
- [ ] Verify navigation shows correct links for each role
- [ ] Test teacher profile creation access control
- [ ] Test search page for both roles
- [ ] Test responsive design on mobile device
- [ ] Test responsive design on tablet
- [ ] Verify all existing teacher profiles still work
- [ ] Update any custom middleware or API routes with role checks

---

## 🛠️ Future Enhancements

### Backend API Protection
Add role checks to API routes:

```typescript
// Example: app/api/teacher/profile/route.ts
export async function POST(request: Request) {
  const session = await getServerSession();
  const role = await getUserRole(session.user.id);
  
  if (role !== 'teacher') {
    return NextResponse.json(
      { error: 'Access denied' },
      { status: 403 }
    );
  }
  
  // Proceed with creating teacher profile
}
```

### Row-Level Security (RLS)
Add Supabase RLS policies:

```sql
-- Only teachers can insert into teacher_profiles
CREATE POLICY "Teachers can create profiles"
ON teacher_profiles FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM profiles
    WHERE profiles.id = auth.uid()
    AND profiles.user_role = 'teacher'
  )
);
```

---

## 📞 Support & Questions

For issues or questions about this implementation:
1. Check the inline code comments
2. Review this documentation
3. Test in development environment first
4. Check browser console for errors
5. Verify database migration was successful

---

## ✅ Completion Status

- [x] Database schema updated with user_role
- [x] Role selection in signup flow
- [x] Role-based navigation
- [x] Access control for teacher profile pages
- [x] Info banners for cross-role access
- [x] Responsive design for all pages
- [x] Type definitions updated
- [x] Documentation created

**Status**: ✅ COMPLETE - Ready for testing and deployment
