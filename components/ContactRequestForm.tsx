'use client';

import { useState, FormEvent } from 'react';
import { validateContactRequest } from '@/lib/validation';
import type { ContactRequestFormData } from '@/lib/types';

interface ContactRequestFormProps {
  teacherId: string;
}

export default function ContactRequestForm({ teacherId }: ContactRequestFormProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<ContactRequestFormData>({
    student_name: '',
    student_phone: '',
    message: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    // Validate
    const validation = validateContactRequest(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          teacher_id: teacherId,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(true);
        setFormData({
          student_name: '',
          student_phone: '',
          message: '',
        });
      } else {
        setError(data.error || 'Failed to send contact request');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-900 mb-2">Request Sent!</h3>
        <p className="text-green-800 text-sm">
          Your contact request has been sent successfully. The teacher will reach out
          to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="student_name" className="block text-sm font-medium mb-2">
          Your Name *
        </label>
        <input
          id="student_name"
          name="student_name"
          type="text"
          value={formData.student_name}
          onChange={handleInputChange}
          className={`input ${errors.student_name ? 'input-error' : ''}`}
          placeholder="Your full name"
          disabled={loading}
        />
        {errors.student_name && (
          <p className="text-red-600 text-sm mt-1">{errors.student_name}</p>
        )}
      </div>

      <div>
        <label htmlFor="student_phone" className="block text-sm font-medium mb-2">
          Phone Number *
        </label>
        <input
          id="student_phone"
          name="student_phone"
          type="text"
          value={formData.student_phone}
          onChange={handleInputChange}
          className={`input ${errors.student_phone ? 'input-error' : ''}`}
          placeholder="+8801XXXXXXXXX"
          disabled={loading}
        />
        {errors.student_phone && (
          <p className="text-red-600 text-sm mt-1">{errors.student_phone}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          Message (Optional)
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          rows={3}
          className={`input ${errors.message ? 'input-error' : ''}`}
          placeholder="Tell the teacher about your requirements..."
          disabled={loading}
        />
        {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message}</p>}
      </div>

      <button type="submit" className="btn btn-primary w-full" disabled={loading}>
        {loading ? 'Sending...' : 'Send Contact Request'}
      </button>

      <p className="text-xs text-gray-500">
        By sending a request, you agree to share your contact information with the
        teacher.
      </p>
    </form>
  );
}
