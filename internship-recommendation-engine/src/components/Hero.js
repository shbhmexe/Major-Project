'use client';

import { ArrowRight, Zap } from 'lucide-react';
import { t } from '@/utils/translations';
import { useRouter } from 'next/navigation';

export default function Hero({ language }) {
  const router = useRouter();

  const navigateToLogin = () => {
    router.push('/login');
  };

  const navigateToInternships = () => {
    router.push('/internship-list');
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 tablet:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 tablet:px-8 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 dark:bg-purple-500/20 border border-purple-200 dark:border-purple-400/30 text-purple-700 dark:text-purple-200 text-sm tablet:text-base font-medium mb-8 tablet:mb-10 transition-colors">
            <Zap className="w-4 h-4 mr-2" />
            Powered by AI Technology
          </div>

          {/* Main Heading */}
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl tablet:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 tablet:mb-8 leading-tight transition-colors">
            {language === 'en' ? (
              <>
                Verified Opportunity <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">Connection Engine (PS-03)</span>
              </>
            ) : (
              // For other languages, just show the simple translated string
              // ensuring no duplication occurs
              <span className="text-slate-900 dark:text-white">
                {t('heroTitle', language)}
              </span>
            )}
          </h1>

          <h2 className="text-xl sm:text-2xl tablet:text-2xl text-purple-700 dark:text-purple-200 mb-4 tablet:mb-6 font-medium transition-colors">
            {t('heroDetailDesc', language)}
          </h2>

          {/* New Sub-detail */}
          <p className="text-sm tablet:text-base text-slate-500 dark:text-gray-400 mb-8 tablet:mb-10 max-w-2xl mx-auto leading-relaxed transition-colors">
            {t('heroSubDetail', language)}
          </p>

          {/* Description - Removing this as it's now covered by sub-detail in the new layout shown in screenshots */}


          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row tablet:flex-row gap-4 tablet:gap-6 justify-center items-center">
            <button
              onClick={navigateToInternships}
              className="group inline-flex items-center px-8 tablet:px-10 py-4 tablet:py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {t('getStarted', language)}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="https://iic.mic.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 tablet:px-10 py-4 tablet:py-5 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-full hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              {t('officialPortal', language)}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={navigateToLogin}
              className="inline-flex items-center px-8 tablet:px-10 py-4 tablet:py-5 bg-white dark:bg-white/10 backdrop-blur-sm text-slate-700 dark:text-white font-semibold rounded-full border border-slate-200 dark:border-white/20 hover:bg-slate-50 dark:hover:bg-white/20 transition-all duration-200 shadow-sm dark:shadow-none"
            >
              {t('learnMore', language)}
            </button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 tablet:grid-cols-3 md:grid-cols-3 gap-8 tablet:gap-12 mt-16 tablet:mt-20 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl tablet:text-5xl font-bold text-slate-900 dark:text-white mb-2 tablet:mb-3 transition-colors">10,000+</div>
              <div className="text-slate-600 dark:text-gray-300 tablet:text-lg transition-colors">{t('activeInternships', language)}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl tablet:text-5xl font-bold text-slate-900 dark:text-white mb-2 tablet:mb-3 transition-colors">95%</div>
              <div className="text-slate-600 dark:text-gray-300 tablet:text-lg transition-colors">{t('matchAccuracy', language)}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl tablet:text-5xl font-bold text-slate-900 dark:text-white mb-2 tablet:mb-3 transition-colors">50,000+</div>
              <div className="text-slate-600 dark:text-gray-300 tablet:text-lg transition-colors">{t('successfulPlacements', language)}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 dark:text-white/40 mb-3 font-medium">
          {t('exploreFurther', language)}
        </span>
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-white/30 rounded-full flex justify-center transition-colors">
          <div className="w-1 h-3 bg-slate-400 dark:bg-white/60 rounded-full mt-2 animate-pulse transition-colors"></div>
        </div>
      </div>
    </section>
  );
}
