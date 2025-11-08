import {
  validateTeacherProfile,
  validateContactRequest,
  isValidPhone,
  isValidEmail,
  normalizePhone,
  validateImageFile,
} from '@/lib/validation';

describe('Validation Utils', () => {
  describe('isValidEmail', () => {
    it('should validate correct email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name+tag@example.co.uk')).toBe(true);
    });

    it('should reject invalid email addresses', () => {
      expect(isValidEmail('invalid')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('test @example.com')).toBe(false);
    });
  });

  describe('normalizePhone', () => {
    it('should remove spaces, dashes, and parentheses', () => {
      expect(normalizePhone('+880 1234-567890')).toBe('+8801234567890');
      expect(normalizePhone('(123) 456-7890')).toBe('1234567890');
      expect(normalizePhone('+880-1234 567 890')).toBe('+8801234567890');
    });
  });

  describe('isValidPhone', () => {
    it('should validate correct phone numbers', () => {
      expect(isValidPhone('+8801234567890')).toBe(true);
      expect(isValidPhone('01234567890')).toBe(true);
      expect(isValidPhone('+1 (234) 567-8900')).toBe(true);
    });

    it('should reject invalid phone numbers', () => {
      expect(isValidPhone('123')).toBe(false);
      expect(isValidPhone('abc')).toBe(false);
      expect(isValidPhone('')).toBe(false);
    });
  });

  describe('validateTeacherProfile', () => {
    it('should validate correct teacher profile', () => {
      const data = {
        display_name: 'John Doe',
        about: 'Experienced teacher',
        city: 'Dhaka',
        country: 'Bangladesh',
        experience_years: 5,
        subjects: ['Mathematics', 'Physics'],
        classes: ['Class 10', 'SSC'],
        is_online: true,
        hourly_rate: 500,
        whatsapp_number: '+8801234567890',
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should reject profile without display name', () => {
      const data = {
        display_name: '',
        subjects: ['Mathematics'],
        classes: ['Class 10'],
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.display_name).toBeDefined();
    });

    it('should reject profile without subjects', () => {
      const data = {
        display_name: 'John Doe',
        subjects: [],
        classes: ['Class 10'],
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.subjects).toBeDefined();
    });

    it('should reject profile without classes', () => {
      const data = {
        display_name: 'John Doe',
        subjects: ['Mathematics'],
        classes: [],
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.classes).toBeDefined();
    });

    it('should reject profile with invalid phone number', () => {
      const data = {
        display_name: 'John Doe',
        subjects: ['Mathematics'],
        classes: ['Class 10'],
        whatsapp_number: '123',
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.whatsapp_number).toBeDefined();
    });

    it('should reject profile with too long about section', () => {
      const data = {
        display_name: 'John Doe',
        about: 'a'.repeat(2001),
        subjects: ['Mathematics'],
        classes: ['Class 10'],
      };

      const result = validateTeacherProfile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.about).toBeDefined();
    });
  });

  describe('validateContactRequest', () => {
    it('should validate correct contact request', () => {
      const data = {
        student_name: 'Jane Doe',
        student_phone: '+8801234567890',
        message: 'I need help with Mathematics',
      };

      const result = validateContactRequest(data);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should reject request without student name', () => {
      const data = {
        student_name: '',
        student_phone: '+8801234567890',
        message: 'Test',
      };

      const result = validateContactRequest(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.student_name).toBeDefined();
    });

    it('should reject request without phone number', () => {
      const data = {
        student_name: 'Jane Doe',
        student_phone: '',
        message: 'Test',
      };

      const result = validateContactRequest(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.student_phone).toBeDefined();
    });

    it('should reject request with invalid phone number', () => {
      const data = {
        student_name: 'Jane Doe',
        student_phone: '123',
        message: 'Test',
      };

      const result = validateContactRequest(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.student_phone).toBeDefined();
    });

    it('should reject request with too long message', () => {
      const data = {
        student_name: 'Jane Doe',
        student_phone: '+8801234567890',
        message: 'a'.repeat(1001),
      };

      const result = validateContactRequest(data);
      expect(result.isValid).toBe(false);
      expect(result.errors.message).toBeDefined();
    });
  });

  describe('validateImageFile', () => {
    it('should validate correct image file', () => {
      const file = new File(['content'], 'test.jpg', { type: 'image/jpeg' });
      Object.defineProperty(file, 'size', { value: 1024 * 1024 }); // 1MB

      const result = validateImageFile(file);
      expect(result.isValid).toBe(true);
    });

    it('should reject file that is too large', () => {
      const file = new File(['content'], 'test.jpg', { type: 'image/jpeg' });
      Object.defineProperty(file, 'size', { value: 6 * 1024 * 1024 }); // 6MB

      const result = validateImageFile(file);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('size');
    });

    it('should reject file with invalid type', () => {
      const file = new File(['content'], 'test.pdf', { type: 'application/pdf' });
      Object.defineProperty(file, 'size', { value: 1024 * 1024 }); // 1MB

      const result = validateImageFile(file);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('image');
    });
  });
});
