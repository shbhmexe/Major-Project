'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProtectedRoute from '@/components/ProtectedRoute';
// Script removed
import { t } from '@/utils/translations';
import {
  User,
  Phone,
  Mail,
  Calendar,
  Edit,
  Save,
  Briefcase,
  GraduationCap,
  MapPin,
  Award,
  CheckCircle,
  Loader2
} from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated, loading, updateProfile } = useAuth();
  const [language, setLanguage] = useState('en');
  const [isEditing, setIsEditing] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const [profileData, setProfileData] = useState({
    displayName: '',
    email: '',
    phoneNumber: '',
    education: '',
    skills: '',
    location: '',
    experience: ''
  });

  const router = useRouter();

  useEffect(() => {
    // Load language preference
    const savedLanguage = localStorage.getItem('preferredLanguage');
    if (savedLanguage && ['en', 'hi', 'gu', 'mr', 'ta'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }

    // Load user data
    if (user) {
      setProfileData({
        displayName: user.displayName || '',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        education: user.education || '',
        skills: user.skills || '',
        location: user.location || '',
        experience: user.experience || ''
      });
    }
  }, [user]);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem('preferredLanguage', lang);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSaveProfile = async () => {
    try {
      await updateProfile(profileData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    // Validate file size (e.g., 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        console.log('Upload success! Image URL:', data.url);
        await updateProfile({ photoURL: data.url });
        // Clear the input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        throw new Error(data.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <Navbar language={language} setLanguage={handleLanguageChange} />

        <main className="container mx-auto px-4 pt-32 pb-12 sm:pt-40 relative z-10">
          <div className="max-w-4xl mx-auto bg-white dark:bg-white/10 backdrop-blur-xl border border-slate-200 dark:border-white/20 rounded-2xl shadow-lg dark:shadow-2xl overflow-hidden transition-colors duration-300">
            {/* Header Banner */}
            <div className="h-32 bg-gradient-to-r from-purple-600/50 to-blue-600/50 relative">
              <div className="absolute -bottom-12 left-8">
                <div className="relative group">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl border-4 border-white dark:border-slate-900 overflow-hidden transition-transform duration-300 group-hover:scale-105">
                    {user?.photoURL ? (
                      <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-12 h-12 sm:w-16 sm:h-16 text-white" />
                    )}
                  </div>
                  <button
                    onClick={handleUploadClick}
                    disabled={uploading}
                    className="absolute inset-0 bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl disabled:cursor-not-allowed"
                  >
                    {uploading ? (
                      <Loader2 className="w-6 h-6 animate-spin text-white" />
                    ) : (
                      <span className="text-xs font-bold uppercase tracking-wider">Change Photo</span>
                    )}
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                  />
                </div>
              </div>
            </div>

            <div className="pt-16 pb-8 px-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2 transition-colors">
                    {profileData.displayName || 'IIC Student'}
                    <span className="bg-green-500/20 text-green-400 border border-green-500/30 text-[10px] px-2 py-0.5 rounded-full uppercase font-bold tracking-tighter">
                      Verified
                    </span>
                  </h1>
                  <p className="text-slate-600 dark:text-purple-300 font-medium transition-colors">Institution&apos;s Innovation Council | Shyam Lal College</p>
                </div>
                <button
                  onClick={handleEditToggle}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl transition-all duration-300 shadow-lg font-semibold"
                >
                  {isEditing ? (
                    <>
                      <Save className="w-5 h-5" />
                      {t('saveProfile', language) || 'Save'}
                    </>
                  ) : (
                    <>
                      <Edit className="w-5 h-5" />
                      {t('editProfile', language) || 'Edit Profile'}
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Details */}
                <div className="md:col-span-2 space-y-8">
                  <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10 transition-colors duration-300">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2 transition-colors">
                      <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                      Personal Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1" />
                          <div className="min-w-0">
                            <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider transition-colors">{t('email', language) || 'Email'}</p>
                            {isEditing ? (
                              <input
                                type="email"
                                name="email"
                                value={profileData.email}
                                onChange={handleInputChange}
                                className="w-full bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white border border-slate-300 dark:border-purple-500/30 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-purple-500 outline-none transition-colors"
                              />
                            ) : (
                              <p className="text-slate-800 dark:text-white font-medium truncate transition-colors">{profileData.email || '-'}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider transition-colors">{t('phoneNumber', language) || 'Phone'}</p>
                            {isEditing ? (
                              <input
                                type="tel"
                                name="phoneNumber"
                                value={profileData.phoneNumber}
                                onChange={handleInputChange}
                                className="w-full bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white border border-slate-300 dark:border-purple-500/30 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-purple-500 outline-none transition-colors"
                              />
                            ) : (
                              <p className="text-slate-800 dark:text-white font-medium transition-colors">{profileData.phoneNumber || '-'}</p>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider transition-colors">{t('location', language) || 'Location'}</p>
                            {isEditing ? (
                              <input
                                type="text"
                                name="location"
                                value={profileData.location}
                                onChange={handleInputChange}
                                className="w-full bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white border border-slate-300 dark:border-purple-500/30 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-purple-500 outline-none transition-colors"
                                placeholder="City, State"
                              />
                            ) : (
                              <p className="text-slate-800 dark:text-white font-medium transition-colors">{profileData.location || '-'}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-1" />
                          <div>
                            <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider transition-colors">{t('education', language) || 'Education'}</p>
                            {isEditing ? (
                              <textarea
                                name="education"
                                value={profileData.education}
                                onChange={handleInputChange}
                                className="w-full bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white border border-slate-300 dark:border-purple-500/30 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-purple-500 outline-none transition-colors"
                                rows="2"
                              />
                            ) : (
                              <p className="text-slate-800 dark:text-white font-medium transition-colors">{profileData.education || '-'}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10 transition-colors duration-300">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2 transition-colors">
                      <Award className="w-5 h-5 text-blue-500 dark:text-blue-400" />
                      Skills & Achievements
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider mb-2 transition-colors">{t('skills', language) || 'Skills'}</p>
                        {isEditing ? (
                          <textarea
                            name="skills"
                            value={profileData.skills}
                            onChange={handleInputChange}
                            className="w-full bg-white dark:bg-slate-900/50 text-slate-900 dark:text-white border border-slate-300 dark:border-purple-500/30 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-purple-500 outline-none transition-colors"
                            rows="3"
                          />
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {(profileData.skills || 'No skills added').split(',').map((skill, i) => (
                              <span key={i} className="bg-purple-100 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-500/20 px-3 py-1 rounded-full text-sm font-semibold transition-colors">
                                {skill.trim()}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="border-t border-slate-200 dark:border-white/10 pt-4 transition-colors">
                        <p className="text-xs text-slate-500 dark:text-gray-400 uppercase font-bold tracking-wider mb-3 transition-colors">Verified Badges</p>
                        <div className="flex gap-4">
                          <div className="flex flex-col items-center gap-1">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-500/20 rounded-full flex items-center justify-center border border-green-200 dark:border-green-500/30 transition-colors">
                              <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                            </div>
                            <span className="text-[10px] text-slate-600 dark:text-gray-300 transition-colors">Identity Verified</span>
                          </div>
                          <div className="flex flex-col items-center gap-1 opacity-40 grayscale">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-200 dark:border-blue-500/30 transition-colors">
                              <GraduationCap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <span className="text-[10px] text-slate-600 dark:text-gray-300 transition-colors">Skill Verified</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Experience/Stats */}
                <div className="md:col-span-1 space-y-6">
                  <div className="bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-600/20 dark:to-blue-600/20 rounded-2xl p-6 border border-slate-200 dark:border-white/10 shadow-lg dark:shadow-xl transition-colors duration-300">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white mb-4 transition-colors">IIC Career Progress</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 dark:text-gray-300 mb-1 transition-colors">
                          <span>Verified Training</span>
                          <span>60%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-1.5 transition-colors">
                          <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-600 dark:text-gray-300 mb-1 transition-colors">
                          <span>Match Potential</span>
                          <span>85%</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-1.5 transition-colors">
                          <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-slate-300 dark:border-white/10 text-center transition-colors">
                      <p className="text-xs text-purple-700 dark:text-purple-200 transition-colors">PS-03 Problem Statement Alignment</p>
                      <p className="text-lg font-bold text-slate-800 dark:text-white mt-1 transition-colors">High Suitability</p>
                    </div>
                  </div>



                  <div className="bg-slate-50 dark:bg-white/5 rounded-2xl p-6 border border-slate-200 dark:border-white/10 transition-colors duration-300">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2 transition-colors">
                      <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      Platform Activity
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-gray-400 transition-colors">Join Date</span>
                        <span className="text-slate-800 dark:text-white transition-colors">Dec 2023</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-gray-400 transition-colors">Opportunities Saved</span>
                        <span className="text-slate-800 dark:text-white transition-colors">14</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-gray-400 transition-colors">IIC Certificates</span>
                        <span className="text-slate-800 dark:text-white transition-colors">0</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer language={language} />
        {/* Script removed */}
      </div >
    </ProtectedRoute >
  );
}