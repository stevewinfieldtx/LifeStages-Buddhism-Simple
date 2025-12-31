export type Religion = 'buddhism' | 'judaism' | 'islam' | 'bible' | 'catholic'

export type Language = 'en' | 'vi' | 'he' | 'ar' | 'es'

export interface Theme {
  id: string
  name: string
  name_vi?: string
  name_he?: string
  name_ar?: string
  name_es?: string
  day_of_week: number // 0-6, Sunday-Saturday
}

export interface DailyContent {
  id: string
  theme_id: string
  religion: Religion
  language: Language
  original_text: string
  original_source: string
  friendly_text: string
  audio_url: string
  images: string[] // Array of 30 image URLs
  created_at: string
}

export interface MeditationPool {
  images: string[] // 60 images (12 per religion)
  music_tracks: string[] // Array of 5-min track URLs
}

export interface UserPreferences {
  religion: Religion
  language: Language
}

export interface AppState {
  preferences: UserPreferences
  currentContent: DailyContent | null
  isPlaying: boolean
  isReflecting: boolean
  currentImageIndex: number
}

// Religion display configs
export const RELIGION_CONFIG: Record<Religion, {
  name: string
  languages: Language[]
  defaultLanguage: Language
  icon: string
  sourceLabel: string
}> = {
  buddhism: {
    name: 'Buddhism',
    languages: ['en', 'vi'],
    defaultLanguage: 'en',
    icon: '☸',
    sourceLabel: 'Sutra'
  },
  judaism: {
    name: 'Judaism',
    languages: ['en', 'he'],
    defaultLanguage: 'en',
    icon: '✡',
    sourceLabel: 'Torah/Talmud'
  },
  islam: {
    name: 'Islam',
    languages: ['en', 'ar'],
    defaultLanguage: 'en',
    icon: '☪',
    sourceLabel: 'Quran/Hadith'
  },
  bible: {
    name: 'Bible',
    languages: ['en', 'es'],
    defaultLanguage: 'en',
    icon: '✝',
    sourceLabel: 'Scripture'
  },
  catholic: {
    name: 'Catholic',
    languages: ['en', 'es'],
    defaultLanguage: 'en',
    icon: '☦',
    sourceLabel: 'Scripture'
  }
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  vi: 'Tiếng Việt',
  he: 'עברית',
  ar: 'العربية',
  es: 'Español'
}
