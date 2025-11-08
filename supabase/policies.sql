-- Row Level Security (RLS) Policies for TeacherKhuji
-- Run this after schema.sql

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.teacher_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- ============================================
-- PROFILES POLICIES
-- ============================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- ============================================
-- TEACHER_PROFILES POLICIES
-- ============================================

-- Anyone can view active teacher profiles
CREATE POLICY "Anyone can view active teacher profiles"
  ON public.teacher_profiles FOR SELECT
  USING (is_active = true);

-- Teachers can insert their own profile
CREATE POLICY "Teachers can create own profile"
  ON public.teacher_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Teachers can update their own profile (but not is_verified or is_active)
CREATE POLICY "Teachers can update own profile"
  ON public.teacher_profiles FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (
    auth.uid() = user_id AND
    -- Ensure user cannot change these fields
    is_verified = (SELECT is_verified FROM public.teacher_profiles WHERE id = teacher_profiles.id) AND
    is_active = (SELECT is_active FROM public.teacher_profiles WHERE id = teacher_profiles.id)
  );

-- Teachers can delete their own profile
CREATE POLICY "Teachers can delete own profile"
  ON public.teacher_profiles FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- CONTACT_REQUESTS POLICIES
-- ============================================

-- Anyone can insert contact requests (anonymous or authenticated)
CREATE POLICY "Anyone can create contact requests"
  ON public.contact_requests FOR INSERT
  WITH CHECK (true);

-- Teachers can view contact requests for their own profile
CREATE POLICY "Teachers can view own contact requests"
  ON public.contact_requests FOR SELECT
  USING (
    teacher_id IN (
      SELECT id FROM public.teacher_profiles WHERE user_id = auth.uid()
    )
  );

-- ============================================
-- ADMINS POLICIES
-- ============================================

-- Only admins can view admins table
CREATE POLICY "Admins can view admins"
  ON public.admins FOR SELECT
  USING (
    user_id IN (SELECT user_id FROM public.admins WHERE user_id = auth.uid())
  );

-- Note: Admin operations on teacher_profiles and other tables
-- are handled via service role key on the server side,
-- which bypasses RLS. This is secure as admin routes are protected
-- by middleware and server-side checks.
