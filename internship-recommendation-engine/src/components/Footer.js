'use client';

import { Facebook, Twitter, Instagram, Linkedin, ExternalLink } from 'lucide-react';
import { t } from '@/utils/translations';

export default function Footer({ language }) {
  const quickLinks = [
    { label: t('officialPortal', language), href: 'https://iic.mic.gov.in/', external: true },
    { label: t('aboutScheme', language), href: '#' },
    { label: t('guidelines', language), href: '#' },
    { label: t('support', language), href: '#' },
    { label: t('privacy', language), href: '#' },
    { label: t('terms', language), href: '#' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-slate-100 dark:bg-black/40 backdrop-blur-sm border-t border-slate-200 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 tablet:px-8 lg:px-8 py-12 tablet:py-16">
        <div className="grid grid-cols-1 tablet:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 tablet:gap-12">
          {/* Brand Section */}
          <div className="tablet:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6 tablet:mb-8">
              <div className="w-12 h-12 tablet:w-16 tablet:h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 tablet:w-8 tablet:h-8 bg-white rounded-full"></div>
              </div>
              <div>
                <div className="text-xl tablet:text-2xl font-bold text-slate-900 dark:text-white transition-colors">Interndisha</div>
                <div className="text-sm tablet:text-base text-slate-500 dark:text-gray-400 transition-colors">{t('footerTagline', language)}</div>
              </div>
            </div>

            <p className="text-slate-600 dark:text-gray-300 tablet:text-lg mb-6 tablet:mb-8 max-w-md leading-relaxed transition-colors">
              {t('footerDesc', language)}
            </p>

            <div className="flex items-center space-x-2 text-sm tablet:text-base text-slate-500 dark:text-gray-400 mb-6 tablet:mb-8 transition-colors">
              <div className="w-2 h-2 tablet:w-3 tablet:h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span>{t('servingText', language)}</span>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 tablet:w-12 tablet:h-12 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/20 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-white/20 transition-colors duration-200 text-slate-600 dark:text-gray-300 hover:text-purple-600 dark:hover:text-white shadow-sm dark:shadow-none"
                  >
                    <IconComponent className="w-5 h-5 tablet:w-6 tablet:h-6" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg tablet:text-xl font-semibold text-slate-900 dark:text-white mb-6 tablet:mb-8 transition-colors">
              {t('quickLinks', language)}
            </h3>
            <ul className="space-y-4 tablet:space-y-5">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={`text-slate-600 dark:text-gray-300 tablet:text-lg hover:text-purple-600 dark:hover:text-white transition-colors duration-200 flex items-center group ${link.external ? 'text-green-600 dark:text-green-300 hover:text-green-700 dark:hover:text-green-200' : ''
                      }`}
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg tablet:text-xl font-semibold text-slate-900 dark:text-white mb-6 tablet:mb-8 transition-colors">
              {t('contact', language)}
            </h3>
            <div className="space-y-4 tablet:space-y-5 text-slate-600 dark:text-gray-300 tablet:text-lg transition-colors">
              <div>
                <div className="font-medium text-slate-900 dark:text-white mb-1 transition-colors">{t('emailLabel', language)}</div>
                <a
                  href="mailto:support@slc.du.ac.in"
                  className="hover:text-purple-600 dark:hover:text-white transition-colors duration-200"
                >
                  support@slc.du.ac.in
                </a>
              </div>

              <div>
                <div className="font-medium text-slate-900 dark:text-white mb-1 transition-colors">{t('helplineLabel', language)}</div>
                <a
                  href="tel:1800-123-4567"
                  className="hover:text-purple-600 dark:hover:text-white transition-colors duration-200"
                >
                  1800-123-4567
                </a>
              </div>

              <div>
                <div className="font-medium text-slate-900 dark:text-white mb-1 transition-colors">{t('hoursLabel', language)}</div>
                <div className="text-sm">
                  {t('weekdayHours', language)}<br />
                  {t('weekendHours', language)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-200 dark:border-white/10 mt-12 tablet:mt-16 pt-8 tablet:pt-10 transition-colors">
          <div className="flex flex-col tablet:flex-row md:flex-row justify-between items-center space-y-4 tablet:space-y-0 md:space-y-0">
            <div className="text-slate-500 dark:text-gray-400 text-sm tablet:text-base transition-colors">
              © 2024 Institution&apos;s Innovation Council (IIC), Shyam Lal College. {t('allRightsReserved', language)}
            </div>

            <div className="flex items-center space-x-6 text-sm tablet:text-base">
              <a
                href="#"
                className="text-slate-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-white transition-colors duration-200"
              >
                {t('privacy', language)}
              </a>
              <a
                href="#"
                className="text-slate-500 dark:text-gray-400 hover:text-purple-600 dark:hover:text-white transition-colors duration-200"
              >
                {t('terms', language)}
              </a>
              <div className="text-slate-500 dark:text-gray-400 transition-colors">
                {t('madeForBharat', language)}
              </div>
            </div>
          </div>
        </div>

        {/* Government Attribution */}
        <div className="mt-6 p-4 bg-white dark:bg-white/5 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none transition-colors">
          <div className="text-center text-sm text-slate-500 dark:text-gray-400 transition-colors">
            <p className="mb-2">
              🇮🇳 {t('iicInitiative', language)}
            </p>
            <p>
              {t('slcTagline', language)}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
