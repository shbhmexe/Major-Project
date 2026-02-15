'use client';

import { t } from '@/utils/translations';
import { useRouter } from 'next/navigation';

export default function OpportunityScheme({ language = 'en' }) {
  const router = useRouter();
  const stats = [
    { value: '10,000+', label: t('activeInternships', language) },
    { value: '95%', label: t('matchAccuracy', language) },
    { value: '50,000+', label: t('successfulPlacements', language) },
  ];

  return (
    <section id="ps03-scheme" className="relative py-28 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50 dark:opacity-30">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-purple-100 dark:bg-purple-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-100 dark:bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Badge */}
        <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white dark:bg-purple-900/20 border border-slate-200 dark:border-purple-500/30 shadow-sm backdrop-blur-md mb-10 transform hover:scale-105 transition-transform cursor-default">
          <span className="flex h-2.5 w-2.5 relative mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-600 dark:bg-purple-500"></span>
          </span>
          <span className="text-sm font-semibold bg-gradient-to-r from-purple-700 to-blue-700 dark:from-purple-300 dark:to-blue-300 bg-clip-text text-transparent">
            {t('aiPowered', language)}
          </span>
        </div>

        {/* Main Title */}
        <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tight mb-8 leading-[1.1]">
          {t('heroTitle', language).split('Connection')[0]} <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 dark:from-purple-400 dark:via-indigo-400 dark:to-blue-400">
            {t('heroTitle', language).includes('Connection') ? 'Connection ' + t('heroTitle', language).split('Connection')[1] : t('heroTitle', language)}
          </span>
        </h2>

        <p className="text-xl sm:text-2xl font-bold text-slate-700 dark:text-purple-200 mb-8 max-w-4xl mx-auto leading-snug">
          {t('heroDetailDesc', language)}
        </p>

        {/* Description */}
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          {t('heroSubDetail', language)}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-24">
          <button
            onClick={() => router.push('/internship-list')}
            className="group relative px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-black rounded-2xl hover:scale-105 transition-all duration-300 shadow-xl overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
              {t('getStarted', language)} <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-10 dark:opacity-0 transition-opacity"></span>
          </button>

          <button className="px-10 py-5 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-bold rounded-2xl border-2 border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 hover:scale-105 transition-all duration-300 flex items-center shadow-lg shadow-emerald-500/10">
            {t('officialPortal', language)} <span className="ml-2">→</span>
          </button>

          <button className="px-10 py-5 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-bold rounded-2xl border-2 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-300 shadow-sm">
            {t('learnMore', language)}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 mt-8">
          {stats.map((stat, index) => (
            <div key={index} className="relative group p-8 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all hover:-translate-y-2">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-center justify-center shadow-md text-purple-600 dark:text-purple-400 group-hover:rotate-12 transition-transform">
                {index === 0 && <span className="text-xl">🚀</span>}
                {index === 1 && <span className="text-xl">🎯</span>}
                {index === 2 && <span className="text-xl">🏆</span>}
              </div>
              <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white mb-3 block">
                {stat.value}
              </span>
              <span className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-20 flex flex-col items-center gap-3 opacity-50">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400">{t('exploreFurther', language)}</span>
          <div className="w-6 h-10 border-2 border-slate-300 dark:border-slate-700 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-600 rounded-full animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}