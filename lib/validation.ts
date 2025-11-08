// Validation utilities for TeacherKhuji
import { VALIDATION, SUBJECTS, CLASSES } from './constants';
import type { TeacherProfileFormData, ContactRequestFormData } from './types';

// Phone number normalization (remove spaces, dashes, etc.)
export function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-\(\)]/g, '');
}

// Validate phone number (basic check)
export function isValidPhone(phone: string): boolean {
  const normalized = normalizePhone(phone);
  return (
    normalized.length >= VALIDATION.PHONE_MIN_LENGTH &&
    normalized.length <= VALIDATION.PHONE_MAX_LENGTH &&
    /^[\+\d]/.test(normalized)
  );
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Sanitize text to prevent XSS (basic implementation)
// For production, consider using DOMPurify
export function sanitizeText(text: string): string {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Validate teacher profile form data
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateTeacherProfile(
  data: Partial<TeacherProfileFormData>
): ValidationResult {
  const errors: Record<string, string> = {};

  // Display name
  if (!data.display_name || data.display_name.trim().length === 0) {
    errors.display_name = 'Display name is required';
  } else if (data.display_name.length < VALIDATION.DISPLAY_NAME_MIN_LENGTH) {
    errors.display_name = `Display name must be at least ${VALIDATION.DISPLAY_NAME_MIN_LENGTH} characters`;
  } else if (data.display_name.length > VALIDATION.DISPLAY_NAME_MAX_LENGTH) {
    errors.display_name = `Display name must not exceed ${VALIDATION.DISPLAY_NAME_MAX_LENGTH} characters`;
  }

  // About (optional but has max length)
  if (data.about && data.about.length > VALIDATION.ABOUT_MAX_LENGTH) {
    errors.about = `About section must not exceed ${VALIDATION.ABOUT_MAX_LENGTH} characters`;
  }

  // City (optional but has max length)
  if (data.city && data.city.length > VALIDATION.CITY_MAX_LENGTH) {
    errors.city = `City must not exceed ${VALIDATION.CITY_MAX_LENGTH} characters`;
  }

  // Country (optional but has max length)
  if (data.country && data.country.length > VALIDATION.COUNTRY_MAX_LENGTH) {
    errors.country = `Country must not exceed ${VALIDATION.COUNTRY_MAX_LENGTH} characters`;
  }

  // Experience years
  if (data.experience_years !== undefined) {
    if (
      data.experience_years < VALIDATION.EXPERIENCE_MIN ||
      data.experience_years > VALIDATION.EXPERIENCE_MAX
    ) {
      errors.experience_years = `Experience must be between ${VALIDATION.EXPERIENCE_MIN} and ${VALIDATION.EXPERIENCE_MAX} years`;
    }
  }

  // Subjects
  if (!data.subjects || data.subjects.length === 0) {
    errors.subjects = 'At least one subject is required';
  } else {
    const invalidSubjects = data.subjects.filter(
      (s) => !SUBJECTS.includes(s as any)
    );
    if (invalidSubjects.length > 0) {
      errors.subjects = 'Invalid subjects selected';
    }
  }

  // Classes
  if (!data.classes || data.classes.length === 0) {
    errors.classes = 'At least one class is required';
  } else {
    const invalidClasses = data.classes.filter(
      (c) => !CLASSES.includes(c as any)
    );
    if (invalidClasses.length > 0) {
      errors.classes = 'Invalid classes selected';
    }
  }

  // Hourly rate
  if (data.hourly_rate !== undefined && data.hourly_rate !== null) {
    if (
      data.hourly_rate < VALIDATION.HOURLY_RATE_MIN ||
      data.hourly_rate > VALIDATION.HOURLY_RATE_MAX
    ) {
      errors.hourly_rate = `Hourly rate must be between ${VALIDATION.HOURLY_RATE_MIN} and ${VALIDATION.HOURLY_RATE_MAX}`;
    }
  }

  // WhatsApp number
  if (data.whatsapp_number) {
    if (!isValidPhone(data.whatsapp_number)) {
      errors.whatsapp_number = 'Invalid WhatsApp number format';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// Validate contact request form data
export function validateContactRequest(
  data: Partial<ContactRequestFormData>
): ValidationResult {
  const errors: Record<string, string> = {};

  // Student name
  if (!data.student_name || data.student_name.trim().length === 0) {
    errors.student_name = 'Student name is required';
  } else if (data.student_name.length < VALIDATION.DISPLAY_NAME_MIN_LENGTH) {
    errors.student_name = `Student name must be at least ${VALIDATION.DISPLAY_NAME_MIN_LENGTH} characters`;
  } else if (data.student_name.length > VALIDATION.DISPLAY_NAME_MAX_LENGTH) {
    errors.student_name = `Student name must not exceed ${VALIDATION.DISPLAY_NAME_MAX_LENGTH} characters`;
  }

  // Student phone
  if (!data.student_phone || data.student_phone.trim().length === 0) {
    errors.student_phone = 'Phone number is required';
  } else if (!isValidPhone(data.student_phone)) {
    errors.student_phone = 'Invalid phone number format';
  }

  // Message (optional but has max length)
  if (data.message && data.message.length > VALIDATION.MESSAGE_MAX_LENGTH) {
    errors.message = `Message must not exceed ${VALIDATION.MESSAGE_MAX_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// Validate image file
export function validateImageFile(file: File): { isValid: boolean; error?: string } {
  if (file.size > VALIDATION.PROFILE_PHOTO_MAX_SIZE) {
    return {
      isValid: false,
      error: `File size must not exceed ${VALIDATION.PROFILE_PHOTO_MAX_SIZE / (1024 * 1024)}MB`,
    };
  }

  if (!VALIDATION.PROFILE_PHOTO_ALLOWED_TYPES.includes(file.type as any)) {
    return {
      isValid: false,
      error: 'File must be a JPEG, PNG, or WebP image',
    };
  }

  return { isValid: true };
}
