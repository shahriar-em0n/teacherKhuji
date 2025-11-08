// Application constants for TeacherKhuji

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Bangla',
  'History',
  'Geography',
  'Economics',
  'Computer Science',
  'ICT',
  'Accounting',
  'Business Studies',
  'Religion',
  'Arabic',
  'Fine Arts',
  'Music',
  'Physical Education',
] as const;

export const CLASSES = [
  'Class 1',
  'Class 2',
  'Class 3',
  'Class 4',
  'Class 5',
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'SSC',
  'HSC',
  'O Level',
  'A Level',
  'University',
  'Professional',
] as const;

export const CITIES = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
  'Comilla',
  'Gazipur',
  'Narayanganj',
  'Cox\'s Bazar',
  'Jessore',
  'Bogra',
  'Dinajpur',
  'Other',
] as const;

export const COUNTRIES = [
  'Bangladesh',
  'India',
  'Pakistan',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Other',
] as const;

// Validation constants
export const VALIDATION = {
  DISPLAY_NAME_MIN_LENGTH: 2,
  DISPLAY_NAME_MAX_LENGTH: 100,
  ABOUT_MAX_LENGTH: 2000,
  MESSAGE_MAX_LENGTH: 1000,
  CITY_MAX_LENGTH: 100,
  COUNTRY_MAX_LENGTH: 100,
  PHONE_MIN_LENGTH: 10,
  PHONE_MAX_LENGTH: 20,
  EXPERIENCE_MIN: 0,
  EXPERIENCE_MAX: 70,
  HOURLY_RATE_MIN: 0,
  HOURLY_RATE_MAX: 100000,
  PROFILE_PHOTO_MAX_SIZE: 5 * 1024 * 1024, // 5MB
  PROFILE_PHOTO_ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'],
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  MAX_LIMIT: 100,
} as const;

// Rate limiting
export const RATE_LIMIT = {
  CONTACT_REQUEST_HOURS: 24,
} as const;

// Storage
export const STORAGE = {
  PROFILE_PHOTOS_BUCKET: 'teacher-profiles',
} as const;
