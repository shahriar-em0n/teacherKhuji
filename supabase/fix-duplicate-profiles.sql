-- Fix Duplicate Teacher Profiles
-- Run this in Supabase SQL Editor

-- Step 1: Check for duplicates
-- This will show you if there are any duplicate profiles
SELECT user_id, COUNT(*) as profile_count
FROM teacher_profiles
GROUP BY user_id
HAVING COUNT(*) > 1;

-- Step 2: Delete duplicate profiles (keep only the latest one)
-- WARNING: This will delete older duplicate profiles!
-- Make sure you want to do this before running!

DELETE FROM teacher_profiles
WHERE id IN (
  SELECT id
  FROM (
    SELECT id, 
           ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) as rn
    FROM teacher_profiles
  ) t
  WHERE t.rn > 1
);

-- Step 3: Add UNIQUE constraint to prevent future duplicates
-- This ensures one user can only have one teacher profile
ALTER TABLE teacher_profiles
ADD CONSTRAINT teacher_profiles_user_id_unique UNIQUE (user_id);

-- Step 4: Verify - should return no rows
SELECT user_id, COUNT(*) as profile_count
FROM teacher_profiles
GROUP BY user_id
HAVING COUNT(*) > 1;
