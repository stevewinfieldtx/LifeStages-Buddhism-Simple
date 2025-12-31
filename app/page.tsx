'use client'

import { useState, useEffect } from 'react'
import { Religion, Language, DailyContent, Theme, RELIGION_CONFIG, LANGUAGE_NAMES } from '@/types'
import { ImageCarousel } from '@/components/ImageCarousel'
import { AudioPlayer } from '@/components/AudioPlayer'
import { ReflectionMode } from '@/components/ReflectionMode'
import { CrossFaithView } from '@/components/CrossFaithView'
import { LanguageToggle } from '@/components/LanguageToggle'

// For demo/development - will be replaced by Supabase fetch
import { DEMO_CONTENT } from '@/lib/demo-data'

export default function Home() {
  const [religion, setReligion] = useState<Religion>('buddhism')
  const [language, setLanguage] = useState<Language>('en')
  const [theme, setTheme] = useState<Theme | null>(null)
  const [content, setContent] = useState<DailyContent | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showReflection, setShowReflection] = useState(false)
  const [showCrossFaith, setShowCrossFaith] = useState(false)
  const [audioEnded, setAudioEnded] = useState(false)

  // Load content based on religion and language
  useEffect(() => {
    // In production, this would fetch from Supabase
    const dayOfWeek = new Date().getDay()
    const todayTheme = DEMO_CONTENT.themes.find(t => t.day_of_week === dayOfWeek)
    setTheme(todayTheme || DEMO_CONTENT.themes[0])
    
    const todayContent = DEMO_CONTENT.content.find(
      c => c.religion === religion && c.language === language && c.theme_id === (todayTheme?.id || '1')
    )
    setContent(todayContent || null)
    setAudioEnded(false)
  }, [religion, language])

  const handleAudioEnd = () => {
    setIsPlaying(false)
    setAudioEnded(true)
  }

  const handleReflect = () => {
    setShowReflection(true)
  }

  const handleCloseReflection = () => {
    setShowReflection(false)
  }

  const availableLanguages = RELIGION_CONFIG[religion].languages

  // Format today's date
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  // Get theme name in current language
  const getThemeName = () => {
    if (!theme) return ''
    const langKey = `name_${language}` as keyof Theme
    return (theme[langKey] as string) || theme.name
  }

  // Determine text direction
  const isRTL = language === 'he' || language === 'ar'

  if (showReflection) {
    return <ReflectionMode onClose={handleCloseReflection} />
  }

  if (showCrossFaith && theme) {
    return (
      <CrossFaithView 
        themeId={theme.id} 
        themeName={theme.name}
        currentReligion={religion}
        onClose={() => setShowCrossFaith(false)} 
      />
    )
  }

  return (
    <div 
      className="min-h-screen" 
      data-religion={religion}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-5 text-center border-b border-white/10 relative">
          {/* Language Toggle */}
          <div className={`absolute top-5 ${isRTL ? 'left-5' : 'right-5'}`}>
            <LanguageToggle
              languages={availableLanguages}
              currentLanguage={language}
              onChange={setLanguage}
            />
          </div>

          <div className="text-xs uppercase tracking-[2px] text-[var(--accent)] mb-1">
            {today}
          </div>
          <h1 className="text-2xl font-light tracking-[3px] uppercase">
            {getThemeName()}
          </h1>
          <div className="text-[11px] text-[var(--text-muted)] mt-1">
            Today's Universal Theme
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-5 flex flex-col gap-6">
          {content ? (
            <>
              {/* Original Text */}
              <section className="glass-card p-5 accent-border">
                <div className="section-label">
                  Today's {RELIGION_CONFIG[religion].sourceLabel}
                </div>
                <p className="text-base leading-relaxed italic">
                  {content.original_text}
                </p>
                <div className="text-[11px] text-[var(--text-muted)] mt-3 text-right">
                  — {content.original_source}
                </div>
              </section>

              {/* Friendly Version */}
              <section className="glass-card p-5 bg-[var(--accent)]/10">
                <div className="section-label">In Everyday Words</div>
                <p className="text-[15px] leading-[1.8] text-[var(--text)]/90">
                  {content.friendly_text}
                </p>
              </section>

              {/* Media Player */}
              <section className="bg-black/40 rounded-2xl overflow-hidden">
                <ImageCarousel 
                  images={content.images} 
                  isPlaying={isPlaying}
                  intervalMs={2000}
                />
                <AudioPlayer
                  audioUrl={content.audio_url}
                  isPlaying={isPlaying}
                  onPlayPause={() => setIsPlaying(!isPlaying)}
                  onEnded={handleAudioEnd}
                />
              </section>

              {/* Reflection Prompt */}
              {audioEnded && (
                <section className="text-center py-4 animate-fade-in">
                  <p className="text-[var(--text)]/70 mb-4 text-sm">
                    Would you like to reflect on this?
                  </p>
                  <button 
                    onClick={handleReflect}
                    className="btn-primary"
                  >
                    Begin 5-Minute Reflection
                  </button>
                </section>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-[var(--text-muted)]">
              Loading today's wisdom...
            </div>
          )}
        </main>

        {/* Cross-Faith Link */}
        <footer className="text-center p-5 border-t border-white/10">
          <button 
            onClick={() => setShowCrossFaith(true)}
            className="btn-outline"
          >
            See How Other Traditions View {theme?.name || 'This Theme'} →
          </button>
        </footer>
      </div>
    </div>
  )
}
