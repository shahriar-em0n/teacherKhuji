'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabaseClient';
import { getUserRole } from '@/lib/auth';
import { SUBJECTS, CLASSES, CITIES, COUNTRIES, STORAGE } from '@/lib/constants';
import { validateTeacherProfile, validateImageFile } from '@/lib/validation';
import type { TeacherProfile, TeacherProfileFormData } from '@/lib/types';

export default function EditTeacherProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  const [currentProfile, setCurrentProfile] = useState<TeacherProfile | null>(null);

  const [formData, setFormData] = useState<Partial<TeacherProfileFormData>>({
    display_name: '',
    about: '',
    city: '',
    country: 'Bangladesh',
    experience_years: 0,
    subjects: [],
    classes: [],
    is_online: false,
    hourly_rate: 0,
    whatsapp_number: '',
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        router.push('/auth/signin');
        return;
      }

      // Check if user is a teacher
      const role = await getUserRole(user.id);
      if (role !== 'teacher') {
        setGeneralError('Access denied. Only teachers can edit profiles.');
        setTimeout(() => router.push('/search'), 2000);
        return;
      }
      setCheckingAccess(false);

      const { data, error: profileError } = await supabase
        .from('teacher_profiles')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1);

      if (profileError) {
        setGeneralError(profileError.message);
        setLoadingProfile(false);
        return;
      }

      if (!data || data.length === 0) {
        router.push('/teacher/profile/create');
        return;
      }

      const profile = data[0];

      setCurrentProfile(profile);
      setFormData({
        display_name: profile.display_name,
        about: profile.about || '',
        city: profile.city || '',
        country: profile.country || 'Bangladesh',
        experience_years: profile.experience_years || 0,
        subjects: profile.subjects || [],
        classes: profile.classes || [],
        is_online: profile.is_online,
        hourly_rate: profile.hourly_rate || 0,
        whatsapp_number: profile.whatsapp_number || '',
      });
      setImagePreview(profile.profile_photo_url || '');
      setLoadingProfile(false);
    } catch (err) {
      setGeneralError('Failed to load profile');
      setLoadingProfile(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
    }));

    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleMultiSelect = (name: 'subjects' | 'classes', value: string) => {
    setFormData((prev) => {
      const current = prev[name] || [];
      const newArray = current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value];
      return { ...prev, [name]: newArray };
    });

    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.isValid) {
      setErrors((prev) => ({ ...prev, profile_photo: validation.error! }));
      return;
    }

    setFormData((prev) => ({ ...prev, profile_photo: file }));
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors.profile_photo;
      return newErrors;
    });

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const uploadImage = async (file: File, userId: string): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${userId}-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from(STORAGE.PROFILE_PHOTOS_BUCKET)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) {
        console.error('Upload error:', uploadError);
        return null;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from(STORAGE.PROFILE_PHOTOS_BUCKET).getPublicUrl(fileName);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      return null;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setGeneralError('');
    setLoading(true);
    setUploadProgress(0);

    const validation = validateTeacherProfile(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setLoading(false);
      return;
    }

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        setGeneralError('You must be signed in to edit your profile');
        setLoading(false);
        return;
      }

      let profilePhotoUrl = currentProfile?.profile_photo_url || null;
      if (formData.profile_photo) {
        setUploadProgress(50);
        const newUrl = await uploadImage(formData.profile_photo, user.id);
        if (!newUrl) {
          setGeneralError('Failed to upload profile photo. Please try again.');
          setLoading(false);
          return;
        }
        profilePhotoUrl = newUrl;
        setUploadProgress(100);
      }

      // Update teacher profile (excluding is_verified and is_active)
      const { error: updateError } = await supabase
        .from('teacher_profiles')
        .update({
          display_name: formData.display_name!,
          about: formData.about || null,
          city: formData.city || null,
          country: formData.country || null,
          experience_years: formData.experience_years || null,
          subjects: formData.subjects || [],
          classes: formData.classes || [],
          is_online: formData.is_online || false,
          hourly_rate: formData.hourly_rate || null,
          whatsapp_number: formData.whatsapp_number || null,
          profile_photo_url: profilePhotoUrl,
        })
        .eq('user_id', user.id);

      if (updateError) {
        setGeneralError(updateError.message);
        setLoading(false);
        return;
      }

      router.push('/teacher/profile');
      router.refresh();
    } catch (error) {
      setGeneralError('An unexpected error occurred');
      setLoading(false);
    }
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="card">
          <h1 className="text-3xl font-bold mb-2">Edit Teacher Profile</h1>
          <p className="text-gray-600 mb-8">Update your profile information</p>

          {generalError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {generalError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="display_name" className="block text-sm font-medium mb-2">
                Display Name *
              </label>
              <input
                id="display_name"
                name="display_name"
                type="text"
                value={formData.display_name}
                onChange={handleInputChange}
                className={`input ${errors.display_name ? 'input-error' : ''}`}
                disabled={loading}
              />
              {errors.display_name && (
                <p className="text-red-600 text-sm mt-1">{errors.display_name}</p>
              )}
            </div>

            <div>
              <label htmlFor="about" className="block text-sm font-medium mb-2">
                About
              </label>
              <textarea
                id="about"
                name="about"
                value={formData.about}
                onChange={handleInputChange}
                rows={4}
                className={`input ${errors.about ? 'input-error' : ''}`}
                disabled={loading}
              />
              {errors.about && <p className="text-red-600 text-sm mt-1">{errors.about}</p>}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium mb-2">
                  City
                </label>
                <select
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className={`input ${errors.city ? 'input-error' : ''}`}
                  disabled={loading}
                >
                  <option value="">Select city</option>
                  {CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="country" className="block text-sm font-medium mb-2">
                  Country
                </label>
                <select
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  className={`input ${errors.country ? 'input-error' : ''}`}
                  disabled={loading}
                >
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="experience_years" className="block text-sm font-medium mb-2">
                  Years of Experience
                </label>
                <input
                  id="experience_years"
                  name="experience_years"
                  type="number"
                  min="0"
                  max="70"
                  value={formData.experience_years}
                  onChange={handleInputChange}
                  className={`input ${errors.experience_years ? 'input-error' : ''}`}
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="hourly_rate" className="block text-sm font-medium mb-2">
                  Hourly Rate (BDT)
                </label>
                <input
                  id="hourly_rate"
                  name="hourly_rate"
                  type="number"
                  min="0"
                  value={formData.hourly_rate}
                  onChange={handleInputChange}
                  className={`input ${errors.hourly_rate ? 'input-error' : ''}`}
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Subjects *</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-60 overflow-y-auto border border-gray-300 rounded-lg p-4">
                {SUBJECTS.map((subject) => (
                  <label key={subject} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.subjects?.includes(subject)}
                      onChange={() => handleMultiSelect('subjects', subject)}
                      className="rounded text-primary-600 focus:ring-primary-500"
                      disabled={loading}
                    />
                    <span className="text-sm">{subject}</span>
                  </label>
                ))}
              </div>
              {errors.subjects && (
                <p className="text-red-600 text-sm mt-1">{errors.subjects}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Classes *</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border border-gray-300 rounded-lg p-4">
                {CLASSES.map((cls) => (
                  <label key={cls} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.classes?.includes(cls)}
                      onChange={() => handleMultiSelect('classes', cls)}
                      className="rounded text-primary-600 focus:ring-primary-500"
                      disabled={loading}
                    />
                    <span className="text-sm">{cls}</span>
                  </label>
                ))}
              </div>
              {errors.classes && (
                <p className="text-red-600 text-sm mt-1">{errors.classes}</p>
              )}
            </div>

            <div>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="is_online"
                  checked={formData.is_online}
                  onChange={handleInputChange}
                  className="rounded text-primary-600 focus:ring-primary-500"
                  disabled={loading}
                />
                <span className="text-sm font-medium">I offer online tutoring</span>
              </label>
            </div>

            <div>
              <label htmlFor="whatsapp_number" className="block text-sm font-medium mb-2">
                WhatsApp Number
              </label>
              <input
                id="whatsapp_number"
                name="whatsapp_number"
                type="text"
                value={formData.whatsapp_number}
                onChange={handleInputChange}
                className={`input ${errors.whatsapp_number ? 'input-error' : ''}`}
                disabled={loading}
              />
              {errors.whatsapp_number && (
                <p className="text-red-600 text-sm mt-1">{errors.whatsapp_number}</p>
              )}
            </div>

            <div>
              <label htmlFor="profile_photo" className="block text-sm font-medium mb-2">
                Profile Photo
              </label>
              <input
                id="profile_photo"
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleImageChange}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                disabled={loading}
              />
              {errors.profile_photo && (
                <p className="text-red-600 text-sm mt-1">{errors.profile_photo}</p>
              )}
              {imagePreview && (
                <div className="mt-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                </div>
              )}
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="mt-2">
                  <div className="bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button type="submit" className="btn btn-primary flex-1" disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => router.push('/teacher/profile')}
                className="btn btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
