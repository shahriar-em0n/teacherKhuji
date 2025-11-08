-- TeacherKhuji Database Schema
-- Run this in your Supabase SQL editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Profiles table (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Teacher profiles table
CREATE TABLE IF NOT EXISTS public.teacher_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  display_name TEXT NOT NULL CHECK (char_length(display_name) >= 2 AND char_length(display_name) <= 100),
  about TEXT CHECK (char_length(about) <= 2000),
  city TEXT CHECK (char_length(city) <= 100),
  country TEXT CHECK (char_length(country) <= 100),
  lat DECIMAL(10, 8),
  lng DECIMAL(11, 8),
  experience_years INTEGER CHECK (experience_years >= 0 AND experience_years <= 70),
  subjects TEXT[] NOT NULL DEFAULT '{}',
  classes TEXT[] NOT NULL DEFAULT '{}',
  is_online BOOLEAN DEFAULT false NOT NULL,
  hourly_rate DECIMAL(10, 2) CHECK (hourly_rate >= 0),
  whatsapp_number TEXT CHECK (char_length(whatsapp_number) >= 10 AND char_length(whatsapp_number) <= 20),
  profile_photo_url TEXT,
  is_verified BOOLEAN DEFAULT false NOT NULL,
  is_active BOOLEAN DEFAULT true NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Contact requests table
CREATE TABLE IF NOT EXISTS public.contact_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  teacher_id UUID REFERENCES public.teacher_profiles(id) ON DELETE CASCADE NOT NULL,
  student_name TEXT NOT NULL CHECK (char_length(student_name) >= 2 AND char_length(student_name) <= 100),
  student_phone TEXT NOT NULL CHECK (char_length(student_phone) >= 10 AND char_length(student_phone) <= 20),
  message TEXT CHECK (char_length(message) <= 1000),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Admins table
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_user_id ON public.teacher_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_is_active ON public.teacher_profiles(is_active);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_is_verified ON public.teacher_profiles(is_verified);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_city ON public.teacher_profiles(city);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_is_online ON public.teacher_profiles(is_online);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_created_at ON public.teacher_profiles(created_at DESC);

-- GIN indexes for array columns (for efficient array filtering)
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_subjects ON public.teacher_profiles USING GIN(subjects);
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_classes ON public.teacher_profiles USING GIN(classes);

-- Full-text search index
CREATE INDEX IF NOT EXISTS idx_teacher_profiles_search ON public.teacher_profiles 
USING GIN(to_tsvector('english', coalesce(display_name, '') || ' ' || coalesce(about, '')));

-- Contact requests indexes
CREATE INDEX IF NOT EXISTS idx_contact_requests_teacher_id ON public.contact_requests(teacher_id);
CREATE INDEX IF NOT EXISTS idx_contact_requests_phone_teacher ON public.contact_requests(student_phone, teacher_id, created_at DESC);

-- Admins index
CREATE INDEX IF NOT EXISTS idx_admins_user_id ON public.admins(user_id);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_teacher_profiles_updated_at BEFORE UPDATE ON public.teacher_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
