-- Admin Helper SQL Scripts for TeacherKhuji
-- Run these in Supabase SQL Editor as needed

-- ============================================
-- CREATE ADMIN USER
-- ============================================
-- After a user signs up, make them an admin:
-- 1. Go to Authentication → Users in Supabase dashboard
-- 2. Copy the user's ID
-- 3. Replace 'USER_ID_HERE' and run:

INSERT INTO public.admins (user_id)
VALUES ('USER_ID_HERE');

-- Verify admin was created:
SELECT a.id, a.user_id, p.email, a.created_at
FROM public.admins a
JOIN public.profiles p ON p.id = a.user_id;


-- ============================================
-- REMOVE ADMIN ACCESS
-- ============================================
-- To remove admin access from a user:

DELETE FROM public.admins
WHERE user_id = 'USER_ID_HERE';


-- ============================================
-- LIST ALL ADMINS
-- ============================================

SELECT 
    a.id,
    p.email,
    a.created_at as admin_since
FROM public.admins a
JOIN public.profiles p ON p.id = a.user_id
ORDER BY a.created_at DESC;


-- ============================================
-- VERIFY A TEACHER
-- ============================================
-- To manually verify a teacher:

UPDATE public.teacher_profiles
SET is_verified = true
WHERE id = 'TEACHER_ID_HERE';

-- Or verify by email:
UPDATE public.teacher_profiles
SET is_verified = true
WHERE user_id = (
    SELECT id FROM public.profiles WHERE email = 'teacher@example.com'
);


-- ============================================
-- ACTIVATE/DEACTIVATE TEACHER
-- ============================================

-- Deactivate a teacher:
UPDATE public.teacher_profiles
SET is_active = false
WHERE id = 'TEACHER_ID_HERE';

-- Reactivate a teacher:
UPDATE public.teacher_profiles
SET is_active = true
WHERE id = 'TEACHER_ID_HERE';


-- ============================================
-- VIEW ALL UNVERIFIED TEACHERS
-- ============================================

SELECT 
    tp.id,
    tp.display_name,
    p.email,
    tp.city,
    tp.subjects,
    tp.created_at
FROM public.teacher_profiles tp
JOIN public.profiles p ON p.id = tp.user_id
WHERE tp.is_verified = false
ORDER BY tp.created_at DESC;


-- ============================================
-- VIEW ALL CONTACT REQUESTS FOR A TEACHER
-- ============================================

SELECT 
    cr.id,
    cr.student_name,
    cr.student_phone,
    cr.message,
    cr.created_at,
    tp.display_name as teacher_name
FROM public.contact_requests cr
JOIN public.teacher_profiles tp ON tp.id = cr.teacher_id
WHERE tp.id = 'TEACHER_ID_HERE'
ORDER BY cr.created_at DESC;


-- ============================================
-- CLEAR OLD CONTACT REQUESTS (TESTING)
-- ============================================
-- Use this to clear rate limit for testing
-- WARNING: Only use in development!

DELETE FROM public.contact_requests
WHERE created_at < NOW() - INTERVAL '1 day';

-- Or clear ALL contact requests (development only):
-- DELETE FROM public.contact_requests;


-- ============================================
-- VIEW DATABASE STATISTICS
-- ============================================

SELECT 
    'Teachers' as type,
    COUNT(*) as total,
    COUNT(*) FILTER (WHERE is_verified = true) as verified,
    COUNT(*) FILTER (WHERE is_active = true) as active
FROM public.teacher_profiles
UNION ALL
SELECT 
    'Contact Requests',
    COUNT(*),
    NULL,
    NULL
FROM public.contact_requests
UNION ALL
SELECT 
    'Admins',
    COUNT(*),
    NULL,
    NULL
FROM public.admins;


-- ============================================
-- SEARCH TEACHERS BY NAME
-- ============================================

SELECT 
    tp.id,
    tp.display_name,
    p.email,
    tp.city,
    tp.is_verified,
    tp.is_active,
    tp.subjects
FROM public.teacher_profiles tp
JOIN public.profiles p ON p.id = tp.user_id
WHERE tp.display_name ILIKE '%SEARCH_TERM%'
ORDER BY tp.display_name;


-- ============================================
-- GET TEACHER BY EMAIL
-- ============================================

SELECT 
    tp.*,
    p.email
FROM public.teacher_profiles tp
JOIN public.profiles p ON p.id = tp.user_id
WHERE p.email = 'teacher@example.com';


-- ============================================
-- DELETE A TEACHER (CASCADE DELETE)
-- ============================================
-- This will also delete their contact requests

DELETE FROM public.teacher_profiles
WHERE id = 'TEACHER_ID_HERE';

-- Or delete by email:
DELETE FROM public.teacher_profiles
WHERE user_id = (
    SELECT id FROM public.profiles WHERE email = 'teacher@example.com'
);


-- ============================================
-- RESET RATE LIMIT FOR A PHONE NUMBER
-- ============================================
-- Use this if you need to allow a phone number to contact again

DELETE FROM public.contact_requests
WHERE student_phone = '+8801234567890'
AND teacher_id = 'TEACHER_ID_HERE';


-- ============================================
-- VIEW TEACHERS BY SUBJECT
-- ============================================

SELECT 
    tp.id,
    tp.display_name,
    tp.city,
    tp.subjects,
    tp.is_verified
FROM public.teacher_profiles tp
WHERE 'Mathematics' = ANY(tp.subjects)
AND tp.is_active = true
ORDER BY tp.created_at DESC;


-- ============================================
-- VIEW TEACHERS BY CLASS
-- ============================================

SELECT 
    tp.id,
    tp.display_name,
    tp.city,
    tp.classes,
    tp.is_verified
FROM public.teacher_profiles tp
WHERE 'Class 10' = ANY(tp.classes)
AND tp.is_active = true
ORDER BY tp.created_at DESC;


-- ============================================
-- BULK VERIFY ALL TEACHERS (USE WITH CAUTION)
-- ============================================
-- This will verify ALL unverified teachers

-- UPDATE public.teacher_profiles
-- SET is_verified = true
-- WHERE is_verified = false;


-- ============================================
-- VIEW RECENT SIGNUPS
-- ============================================

SELECT 
    p.id,
    p.email,
    p.created_at,
    CASE 
        WHEN tp.id IS NOT NULL THEN 'Teacher'
        WHEN a.id IS NOT NULL THEN 'Admin'
        ELSE 'User'
    END as role
FROM public.profiles p
LEFT JOIN public.teacher_profiles tp ON tp.user_id = p.id
LEFT JOIN public.admins a ON a.user_id = p.id
ORDER BY p.created_at DESC
LIMIT 20;


-- ============================================
-- CHECK INDEXES
-- ============================================
-- Verify all indexes are created properly

SELECT 
    schemaname,
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
AND tablename IN ('profiles', 'teacher_profiles', 'contact_requests', 'admins')
ORDER BY tablename, indexname;


-- ============================================
-- REBUILD INDEXES (IF NEEDED)
-- ============================================

REINDEX TABLE public.teacher_profiles;
REINDEX TABLE public.contact_requests;


-- ============================================
-- VIEW TABLE SIZES
-- ============================================

SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;


-- ============================================
-- BACKUP DATA (EXPORT TO JSON)
-- ============================================
-- Run these to get JSON exports for backup

SELECT json_agg(row_to_json(t))
FROM (
    SELECT * FROM public.teacher_profiles
) t;


-- ============================================
-- CREATE TEST DATA (DEVELOPMENT ONLY)
-- ============================================
-- WARNING: Only use this in a test database!

-- First, create a test user in Supabase Auth dashboard or via signup
-- Then insert test teacher profile:

-- INSERT INTO public.teacher_profiles (
--     user_id,
--     display_name,
--     about,
--     city,
--     country,
--     experience_years,
--     subjects,
--     classes,
--     is_online,
--     hourly_rate,
--     whatsapp_number,
--     is_verified,
--     is_active
-- ) VALUES (
--     'TEST_USER_ID_HERE',
--     'Test Teacher',
--     'Experienced mathematics and physics teacher with 10 years of teaching experience.',
--     'Dhaka',
--     'Bangladesh',
--     10,
--     ARRAY['Mathematics', 'Physics'],
--     ARRAY['Class 9', 'Class 10', 'SSC'],
--     true,
--     500,
--     '+8801234567890',
--     true,
--     true
-- );


-- ============================================
-- TROUBLESHOOTING
-- ============================================

-- Check if RLS is enabled on tables:
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';

-- View RLS policies:
SELECT schemaname, tablename, policyname, cmd, qual
FROM pg_policies
WHERE schemaname = 'public';

-- Check triggers:
SELECT 
    trigger_name,
    event_manipulation,
    event_object_table,
    action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public';


-- ============================================
-- NOTES
-- ============================================
-- Always replace placeholders:
--   - USER_ID_HERE
--   - TEACHER_ID_HERE
--   - SEARCH_TERM
--   - teacher@example.com
--   - +8801234567890
-- 
-- For production: Be careful with DELETE and UPDATE operations
-- For development: Use freely for testing
