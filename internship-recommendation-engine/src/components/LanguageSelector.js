'use client';

import React from 'react';
import { t } from '../utils/translations';

const LanguageSelector = ({ onLanguageSelect, currentLanguage = 'en' }) => {
  const languages = [
    { code: 'en', name: 'English', abbrev: 'EN' },
    { code: 'hi', name: 'हिंदी', abbrev: 'HI' },
    { code: 'gu', name: 'ગુજરાતી', abbrev: 'GU' },
    { code: 'mr', name: 'मराठी', abbrev: 'MR' },
    { code: 'ta', name: 'தமிழ்', abbrev: 'TA' },
    { code: 'ur', name: 'اردو', abbrev: 'UR' }
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-700 text-center font-medium">
        {t('chatbotSelectLanguage', currentLanguage)}
      </p>

      <div className="grid grid-cols-2 gap-3">
        {languages.map((language) => (
          <button
            key={language.code}
            onClick={() => onLanguageSelect(language.code)}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200 group ${currentLanguage === language.code
                ? 'bg-purple-50 border-purple-500 shadow-md shadow-purple-200/50'
                : 'bg-white border-gray-100 hover:border-purple-200 hover:bg-purple-50/30'
              }`}
          >
            <span className={`text-xl font-bold mb-1 ${currentLanguage === language.code ? 'text-purple-600' : 'text-gray-400 group-hover:text-purple-400'}`}>
              {language.abbrev}
            </span>
            <span className={`font-semibold text-sm ${currentLanguage === language.code ? 'text-purple-900' : 'text-gray-700'}`}>
              {language.name}
            </span>
            <span className="text-[10px] text-gray-400 uppercase tracking-tighter mt-0.5">
              {language.code === 'en' ? 'English' : language.name}
            </span>

            {currentLanguage === language.code && (
              <div className="absolute top-2 right-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;