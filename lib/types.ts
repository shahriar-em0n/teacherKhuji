// Database types for TeacherKhuji

export type UserRole = 'teacher' | 'student';

export interface Profile {
  id: string;
  email: string;
  user_role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface TeacherProfile {
  id: string;
  user_id: string;
  display_name: string;
  about: string | null;
  city: string | null;
  country: string | null;
  lat: number | null;
  lng: number | null;
  experience_years: number | null;
  subjects: string[];
  classes: string[];
  is_online: boolean;
  hourly_rate: number | null;
  whatsapp_number: string | null;
  profile_photo_url: string | null;
  is_verified: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactRequest {
  id: string;
  teacher_id: string;
  student_name: string;
  student_phone: string;
  message: string | null;
  created_at: string;
}

export interface Admin {
  id: string;
  user_id: string;
  created_at: string;
}

// Form data types
export interface TeacherProfileFormData {
  display_name: string;
  about: string;
  city: string;
  country: string;
  lat?: number;
  lng?: number;
  experience_years: number;
  subjects: string[];
  classes: string[];
  is_online: boolean;
  hourly_rate: number;
  whatsapp_number: string;
  profile_photo?: File;
}

export interface ContactRequestFormData {
  student_name: string;
  student_phone: string;
  message: string;
}

// Search filters
export interface SearchFilters {
  query?: string;
  subject?: string;
  class?: string;
  city?: string;
  is_online?: boolean;
  verified_only?: boolean;
  page?: number;
  limit?: number;
}

// API response types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  error: string;
  details?: string;
}

export interface ApiSuccess<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
}
