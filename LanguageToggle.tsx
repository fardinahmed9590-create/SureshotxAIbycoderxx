
import React from 'react';
import { Language } from '../types';
import { LANGUAGES } from '../constants';

interface LanguageToggleProps {
  current: Language;
  onSelect: (lang: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ current, onSelect }) => {
  return (
    <div className="flex gap-2 justify-center mt-6">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onSelect(lang.code)}
          className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all ${
            current === lang.code
              ? 'bg-green-500/20 border-green-500 text-green-400'
              : 'border-white/10 text-white/40 hover:text-white/80 hover:border-white/30'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
};
