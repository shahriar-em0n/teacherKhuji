-- Add Admin Users
-- Replace the user IDs with actual user IDs from Authentication → Users

-- Method 1: Add by User ID (if you know the UUID)
INSERT INTO admins (user_id)
VALUES ('YOUR-USER-ID-HERE')
ON CONFLICT (user_id) DO NOTHING;

-- Method 2: Add by Email (easier!)
-- This finds the user by email and adds them as admin
INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email = 'admin@example.com'
ON CONFLICT (user_id) DO NOTHING;

-- Add Multiple Admins at Once
INSERT INTO admins (user_id)
SELECT id FROM auth.users
WHERE email IN (
  'admin1@example.com',
  'admin2@example.com',
  'shahriar@example.com'
)
ON CONFLICT (user_id) DO NOTHING;

-- Check who is admin
SELECT 
  a.id,
  a.user_id,
  u.email,
  a.created_at
FROM admins a
JOIN auth.users u ON a.user_id = u.id
ORDER BY a.created_at DESC;

-- Remove an admin (if needed)
-- DELETE FROM admins WHERE user_id = 'USER-ID-HERE';
