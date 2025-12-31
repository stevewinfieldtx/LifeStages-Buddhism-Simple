'use client'

import { Language, LANGUAGE_NAMES } from '@/types'

interface LanguageToggleProps {
  languages: Language[]
  currentLanguage: Language
  onChange: (lang: Language) => void
}

export function LanguageToggle({ languages, currentLanguage, onChange }: LanguageToggleProps) {
  // Get short display code
  const getShortCode = (lang: Language): string => {
    const codes: Record<Language, string> = {
      en: 'EN',
      vi: 'VI',
      he: 'עב',
      ar: 'عر',
      es: 'ES'
    }
    return codes[lang]
  }

  return (
    <div className="lang-toggle">
      {languages.map(lang => (
        <button
          key={lang}
          onClick={() => onChange(lang)}
          className={`lang-btn ${lang === currentLanguage ? 'active' : ''}`}
          title={LANGUAGE_NAMES[lang]}
        >
          {getShortCode(lang)}
        </button>
      ))}
    </div>
  )
}
