'use client';

import React from 'react';
import Image from 'next/image';
import { t } from '@/utils/translations';

export default function CompanyLogoStrip({ language }) {
  // Company logos array with image paths
  // Company logos array with domains for Clearbit API
  const companyLogos = [
    { name: 'HCLTech', domain: 'hcltech.com' },
    { name: 'Infosys', domain: 'infosys.com' },
    { name: 'Accenture', domain: 'accenture.com' },
    { name: 'Cognizant', domain: 'cognizant.com' },
    { name: 'Wipro', domain: 'wipro.com' },
    { name: 'MCL', domain: 'mcl.gov.in' },
    { name: 'NMDC', domain: 'nmdc.co.in' },
    { name: 'Unilever', domain: 'unilever.com' },
    { name: 'REC', domain: 'recindia.nic.in' },
    { name: 'JSW', domain: 'jsw.in' },
    // Duplicates for continuous scroll
    { name: 'HCLTech', domain: 'hcltech.com' },
    { name: 'Infosys', domain: 'infosys.com' },
    { name: 'Accenture', domain: 'accenture.com' },
    { name: 'Cognizant', domain: 'cognizant.com' },
    { name: 'Wipro', domain: 'wipro.com' },
    { name: 'MCL', domain: 'mcl.gov.in' },
    { name: 'NMDC', domain: 'nmdc.co.in' },
    { name: 'Unilever', domain: 'unilever.com' },
    { name: 'REC', domain: 'recindia.nic.in' },
    { name: 'JSW', domain: 'jsw.in' },
  ];

  return (
    <section className="py-12 bg-slate-100 dark:bg-purple-900 backdrop-blur-sm overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">
            {t('partnerTitle', language)}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto"></div>
        </div>
      </div>

      {/* Infinite Scrolling Logo Strip */}
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {companyLogos.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="mx-8 flex items-center justify-center h-24 w-48 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-4 transition-all hover:scale-110 group border border-white/10"
            >
              <Image
                src={`https://unavatar.io/${company.domain}?fallback=https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random`}
                alt={`${company.name} logo`}
                width={160}
                height={64}
                unoptimized
                style={{ height: 'auto' }}
                className="max-h-16 w-auto object-contain filter drop-shadow-sm transition-all duration-300 group-hover:drop-shadow-md"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center">
          {companyLogos.map((company, index) => (
            <div
              key={`${company.name}-duplicate-${index}`}
              className="mx-8 flex items-center justify-center h-24 w-48 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-4 transition-all hover:scale-110 group border border-white/10"
            >
              <Image
                src={`https://unavatar.io/${company.domain}?fallback=https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random`}
                alt={`${company.name} logo`}
                width={160}
                height={64}
                unoptimized
                style={{ height: 'auto' }}
                className="max-h-16 w-auto object-contain filter drop-shadow-sm transition-all duration-300 group-hover:drop-shadow-md"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}