'use client';

import { User, Brain, Target, Send } from 'lucide-react';
import { t } from '@/utils/translations';
import { useRouter } from 'next/navigation';

export default function HowItWorks({ language }) {
  const router = useRouter();
  const steps = [
    {
      icon: User,
      title: t('step1', language),
      description: t('step1Desc', language),
      color: 'from-blue-500 to-blue-600',
      step: '01'
    },
    {
      icon: Brain,
      title: t('step2', language),
      description: t('step2Desc', language),
      color: 'from-purple-500 to-purple-600',
      step: '02'
    },
    {
      icon: Target,
      title: t('step3', language),
      description: t('step3Desc', language),
      color: 'from-green-500 to-green-600',
      step: '03'
    },
    {
      icon: Send,
      title: t('step4', language),
      description: t('step4Desc', language),
      color: 'from-orange-500 to-red-500',
      step: '04'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 tablet:py-24 bg-white dark:bg-white/5 backdrop-blur-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 tablet:px-8 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 tablet:mb-20">
          <h2 className="text-3xl sm:text-4xl tablet:text-5xl font-bold text-slate-900 dark:text-white mb-4 tablet:mb-6 transition-colors">
            {t('howItWorksTitle', language)}
          </h2>
          <p className="text-xl tablet:text-2xl text-slate-600 dark:text-gray-300 max-w-3xl mx-auto transition-colors">
            {t('howItWorksSubtitle', language)}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-6"></div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Desktop Layout */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="relative">
                    {/* Step Card */}
                    <div className="bg-slate-50 dark:bg-white/10 backdrop-blur-sm border border-slate-200 dark:border-white/20 rounded-2xl p-8 text-center hover:bg-slate-100 dark:hover:bg-white/15 transition-all duration-300 hover:transform hover:-translate-y-2 shadow-sm dark:shadow-none">
                      {/* Step Number */}
                      <div className="text-6xl font-bold text-slate-200 dark:text-white/20 mb-4 transition-colors">
                        {step.step}
                      </div>

                      {/* Icon */}
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                        <IconComponent className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 dark:text-gray-300 leading-relaxed transition-colors">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow (except for last step) */}
                    {index < steps.length - 1 && (
                      <div className="absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 z-10">
                        <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500"></div>
                        <div className="absolute right-0 top-1/2 transform -translate-y-1/2">
                          <div className="w-0 h-0 border-l-4 border-l-blue-500 border-t-2 border-t-transparent border-b-2 border-b-transparent"></div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tablet Layout */}
          <div className="hidden tablet:block lg:hidden">
            <div className="grid grid-cols-2 gap-8 tablet:gap-10">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className="bg-slate-50 dark:bg-white/10 backdrop-blur-sm border border-slate-200 dark:border-white/20 rounded-2xl p-8 tablet:p-10 text-center hover:bg-slate-100 dark:hover:bg-white/15 transition-all duration-300 hover:transform hover:-translate-y-2 shadow-sm dark:shadow-none">
                      {/* Step Number */}
                      <div className="text-5xl tablet:text-6xl font-bold text-slate-200 dark:text-white/20 mb-4 tablet:mb-6 transition-colors">
                        {step.step}
                      </div>

                      {/* Icon */}
                      <div className={`w-16 h-16 tablet:w-20 tablet:h-20 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-6 tablet:mb-8 shadow-lg`}>
                        <IconComponent className="w-8 h-8 tablet:w-10 tablet:h-10 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl tablet:text-2xl font-semibold text-slate-900 dark:text-white mb-4 tablet:mb-6 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 dark:text-gray-300 tablet:text-lg leading-relaxed transition-colors">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="tablet:hidden space-y-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-slate-50 dark:bg-white/10 backdrop-blur-sm border border-slate-200 dark:border-white/20 rounded-2xl p-8 hover:bg-slate-100 dark:hover:bg-white/15 transition-all duration-300 shadow-sm dark:shadow-none">
                    <div className="flex items-start space-x-6">
                      {/* Step Number & Icon */}
                      <div className="flex-shrink-0">
                        <div className="text-2xl font-bold text-slate-200 dark:text-white/30 mb-2 transition-colors">
                          {step.step}
                        </div>
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3 transition-colors">
                          {step.title}
                        </h3>
                        <p className="text-slate-600 dark:text-gray-300 leading-relaxed transition-colors">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Arrow (except for last step) */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center py-4">
                      <div className="w-0.5 h-8 bg-gradient-to-b from-purple-500 to-blue-500"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 tablet:mt-20">
          <button
            onClick={() => router.push('/internship-list')}
            className="inline-flex items-center px-8 tablet:px-10 py-4 tablet:py-5 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            {t('startJourney', language)}
          </button>
        </div>
      </div>
    </section>
  );
}
