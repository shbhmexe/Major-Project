'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, Globe, LogIn, LogOut, User, Check, List } from 'lucide-react';
import { t } from '@/utils/translations';
import { useAuth } from '@/contexts/AuthContext';
import GooeyNav from './GooeyNav';
import ThemeToggle from './ThemeToggle';

export default function Navbar({ language, setLanguage }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'हिन्दी', native: 'Hindi' },
    { code: 'gu', name: 'ગુજરાતી', native: 'Gujarati' },
    { code: 'mr', name: 'मराठी', native: 'Marathi' },
    { code: 'ta', name: 'தமிழ்', native: 'Tamil' },
    { code: 'te', name: 'తెలుగు', native: 'Telugu' },
    { code: 'bn', name: 'বাংলা', native: 'Bengali' },
    { code: 'kn', name: 'ಕನ್ನಡ', native: 'Kannada' },
    { code: 'ml', name: 'മലയാളം', native: 'Malayalam' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ', native: 'Punjabi' },
    { code: 'ur', name: 'اردو', native: 'Urdu' }
  ];

  const currentLangLabel = languages.find(l => l.code === language)?.name || 'Language';
  const [activeNavIndex, setActiveNavIndex] = useState(0);
  const { user, isAuthenticated, logout, isTranslating } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Handle GooeyNav link clicks for smooth scrolling
  const handleGooeyNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    }
  };

  const handleNavigation = (path) => {
    router.push(path);
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
    setIsMenuOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  // Update active nav index based on current pathname
  useEffect(() => {
    if (isAuthenticated) {
      if (pathname === '/dashboard') {
        setActiveNavIndex(1);
      } else if (pathname === '/internship-list') {
        setActiveNavIndex(2);
      } else if (pathname === '/profile') {
        setActiveNavIndex(3);
      } else {
        setActiveNavIndex(0); // Home
      }
    } else {
      if (pathname === '/') {
        setActiveNavIndex(0);
      }
    }
  }, [pathname, isAuthenticated]);

  // Handle clicking outside to close language dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isLangOpen && !e.target.closest('.lang-selector-container')) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isLangOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-purple-900/90 backdrop-blur-md border-b border-slate-200 dark:border-purple-500/20 shadow-lg dark:shadow-purple-900/20 transition-colors duration-300">
      {isTranslating && (
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 animate-pulse transition-all"></div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 tablet:px-8 lg:px-8">
        <div className="flex items-center justify-between h-16 tablet:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="text-xl tablet:text-2xl font-bold text-purple-600 dark:text-white transition-colors">
              Interndisha
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden tablet:block">
            {isAuthenticated ? (
              <div className="ml-10 tablet:ml-12 flex items-baseline space-x-4 tablet:space-x-6">
                <div onClick={(e) => {
                  const target = e.target.closest('a');
                  if (target && target.href) {
                    const href = target.getAttribute('href');
                    handleGooeyNavClick(e, href);
                  }
                }}>
                  <GooeyNav
                    items={[
                      { label: t('home', language), href: '/' },
                      { label: t('dashboard', language), href: '/dashboard' },
                      { label: t('internships', language), href: '/internship-list' },
                      { label: t('profile', language), href: '/profile' }
                    ]}
                    particleCount={10}
                    colors={[1, 2, 3, 4]}
                    initialActiveIndex={activeNavIndex}
                    onNavItemClick={(e, href) => {
                      e.preventDefault();
                      if (href.startsWith('#')) {
                        scrollToSection(href.substring(1));
                      } else {
                        router.push(href);
                      }
                    }}
                  />
                </div>
                <div className="flex items-center space-x-2 ml-4 tablet:ml-6">
                  <div
                    onClick={() => router.push('/profile')}
                    className="flex items-center space-x-2 text-slate-700 dark:text-purple-200 px-3 py-1.5 bg-slate-100 dark:bg-purple-800/30 rounded-lg border border-slate-200 dark:border-purple-500/30 cursor-pointer hover:bg-slate-200 dark:hover:bg-purple-800/50 transition-all"
                  >
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-7 h-7 rounded-full object-cover border border-purple-400/50"
                      />
                    ) : (
                      <User className="w-4 h-4" />
                    )}
                    <span className="text-sm font-medium">
                      {user?.displayName || user?.email?.split('@')[0] || user?.phoneNumber || 'User'}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-slate-600 dark:text-purple-200 hover:text-red-600 dark:hover:text-white bg-red-50 dark:bg-red-600/20 hover:bg-red-100 dark:hover:bg-red-600/40 px-3 py-2 rounded-md text-sm font-medium transition-colors border border-red-200 dark:border-red-500/30"
                  >
                    <LogOut className="w-4 h-4" />
                    {t('logout', language)}
                  </button>
                </div>
              </div>
            ) : (
              <div className="ml-10 tablet:ml-12 flex items-baseline space-x-4 tablet:space-x-6">
                <div onClick={(e) => {
                  const target = e.target.closest('a');
                  if (target && target.href) {
                    const href = target.getAttribute('href');
                    handleGooeyNavClick(e, href);
                  }
                }}>
                  <GooeyNav
                    items={[
                      { label: t('home', language), href: '/' },
                      { label: t('features', language), href: '#features' },
                      { label: t('howItWorks', language), href: '#how-it-works' }
                    ]}
                    particleCount={10}
                    colors={[1, 2, 3, 4]}
                  />
                </div>
                <div className="flex items-center space-x-2 ml-4 tablet:ml-6">
                  <a
                    href="https://iic.mic.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-green-700 dark:text-green-300 hover:text-green-800 dark:hover:text-green-200 px-3 py-2 rounded-md text-sm font-medium transition-colors border border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-600/20 hover:bg-green-100 dark:hover:bg-green-600/40"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {t('officialPortal', language)}
                  </a>
                  <Link href="/login" className="flex items-center space-x-2 text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    <LogIn className="w-4 h-4" />
                    {t('login', language)}
                  </Link>
                  <Link href="/register" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
                    {t('signUp', language)}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Language Dropdown & Theme Toggle */}
          <div className="flex items-center space-x-2 tablet:space-x-4">
            <ThemeToggle />

            <div className="relative lang-selector-container">
              <button
                onClick={() => !isTranslating && setIsLangOpen(!isLangOpen)}
                disabled={isTranslating}
                className={`flex items-center space-x-2 text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-all ${isTranslating ? 'opacity-50 cursor-not-allowed' : ''} ${isLangOpen ? 'bg-slate-100 dark:bg-purple-800/40 text-purple-600' : ''}`}
              >
                {isTranslating ? (
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Globe className={`w-4 h-4 transition-transform duration-300 ${isLangOpen ? 'rotate-12 scale-110' : ''}`} />
                )}
                <span>{isTranslating ? t('translating', language) : currentLangLabel}</span>
                {!isTranslating && (
                  <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                )}
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-xl shadow-2xl py-2 z-50 border border-slate-100 dark:border-purple-500/20 animate-in fade-in zoom-in duration-200 origin-top-right">
                  {[
                    { code: 'en', name: 'English', native: 'English' },
                    { code: 'hi', name: 'हिन्दी', native: 'Hindi' },
                    { code: 'gu', name: 'ગુજરાતી', native: 'Gujarati' },
                    { code: 'mr', name: 'मराठी', native: 'Marathi' },
                    { code: 'ta', name: 'தமிழ்', native: 'Tamil' },
                    { code: 'ur', name: 'اردو', native: 'Urdu' }
                  ].map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex items-center justify-between px-4 py-2.5 text-sm w-full text-left transition-colors hover:bg-purple-50 dark:hover:bg-purple-900/40 ${language === lang.code ? 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-900/20 font-semibold' : 'text-slate-700 dark:text-gray-300'}`}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{lang.name}</span>
                        <span className="text-[10px] opacity-60 uppercase tracking-wider">{lang.native}</span>
                      </div>
                      {language === lang.code && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="tablet:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white transition-colors"
              >
                {isMenuOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {
        isMenuOpen && (
          <div className="tablet:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-purple-500/20 shadow-lg">
              <Link href="/" className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home', language)}
              </Link>

              {/* Language Selector for Mobile */}
              <div className="border-t border-white/10 pt-2 pb-1">
                <div className="px-3 py-2 flex items-center justify-between">
                  <span className="text-gray-400 text-sm">{t('language', language)}:</span>
                  <ThemeToggle />
                </div>
                <div className="space-y-1">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'en' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>English</span>
                    {language === 'en' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('hi')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'hi' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>हिन्दी (Hindi)</span>
                    {language === 'hi' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('gu')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'gu' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>ગુજરાતી (Gujarati)</span>
                    {language === 'gu' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('mr')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'mr' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>मराठी (Marathi)</span>
                    {language === 'mr' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('ta')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'ta' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>தமிழ் (Tamil)</span>
                    {language === 'ta' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('te')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'te' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>తెలుగు (Telugu)</span>
                    {language === 'te' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('bn')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'bn' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>বাংলা (Bengali)</span>
                    {language === 'bn' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('kn')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'kn' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>ಕನ್ನಡ (Kannada)</span>
                    {language === 'kn' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('ml')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'ml' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>മലയാളം (Malayalam)</span>
                    {language === 'ml' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('pa')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'pa' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>ਪੰਜਾਬੀ (Punjabi)</span>
                    {language === 'pa' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                  <button
                    onClick={() => setLanguage('ur')}
                    className={`flex items-center space-x-2 w-full text-left px-3 py-2 text-sm ${language === 'ur' ? 'text-purple-600 dark:text-white bg-slate-100 dark:bg-gray-700' : 'text-slate-600 dark:text-gray-300'} rounded-md`}
                  >
                    <span>اردو (Urdu)</span>
                    {language === 'ur' && <Check className="w-4 h-4 ml-auto" />}
                  </button>
                </div>
              </div>

              {isAuthenticated ? (
                <>
                  <Link href="/dashboard" className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('dashboard', language)}
                  </Link>
                  <Link href="/internship-list" className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('internships', language)}
                  </Link>
                  <Link href="/profile" className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('profile', language)}
                  </Link>
                  <div
                    onClick={() => {
                      router.push('/profile');
                      setIsMenuOpen(false);
                    }}
                    className="flex items-center space-x-2 px-3 py-2 border-t border-slate-200 dark:border-purple-500/20 bg-slate-50 dark:bg-purple-800/20 rounded-lg cursor-pointer"
                  >
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-7 h-7 rounded-full object-cover border border-purple-400/50"
                      />
                    ) : (
                      <User className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    )}
                    <span className="text-slate-700 dark:text-purple-200 text-sm font-medium">
                      {user?.displayName || user?.email?.split('@')[0] || user?.phoneNumber || 'User'}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 text-slate-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    {t('logout', language)}
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => scrollToSection('features')}
                    className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                  >
                    {t('features', language)}
                  </button>
                  <button
                    onClick={() => scrollToSection('how-it-works')}
                    className="text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                  >
                    {t('howItWorks', language)}
                  </button>
                  <Link href="/login" className="flex items-center space-x-2 text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LogIn className="w-4 h-4" />
                    {t('login', language)}
                  </Link>
                  <Link href="/register" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white block px-3 py-2 rounded-md text-base font-medium text-center transition-all duration-200 mx-3 mt-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {t('signUp', language)}
                  </Link>
                </>
              )}
            </div>
          </div>
        )
      }
    </nav >
  );
}
