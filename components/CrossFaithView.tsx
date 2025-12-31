'use client'

import { useState, useEffect } from 'react'
import { Religion, DailyContent, RELIGION_CONFIG } from '@/types'
import { motion } from 'framer-motion'

// In production, fetch from Supabase
import { DEMO_CONTENT } from '@/lib/demo-data'

interface CrossFaithViewProps {
  themeId: string
  themeName: string
  currentReligion: Religion
  onClose: () => void
}

export function CrossFaithView({ themeId, themeName, currentReligion, onClose }: CrossFaithViewProps) {
  const [contents, setContents] = useState<DailyContent[]>([])
  const [expandedReligion, setExpandedReligion] = useState<Religion | null>(null)

  useEffect(() => {
    // In production: getAllContentForTheme(themeId, 'en')
    const allContent = DEMO_CONTENT.content.filter(
      c => c.theme_id === themeId && c.language === 'en'
    )
    setContents(allContent)
  }, [themeId])

  const religions: Religion[] = ['buddhism', 'judaism', 'islam', 'bible', 'catholic']

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a]">
      <div className="max-w-md mx-auto min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-5 border-b border-white/10">
          <button 
            onClick={onClose}
            className="text-[var(--accent)] text-sm mb-3 flex items-center gap-2"
          >
            ← Back
          </button>
          <h1 className="text-xl font-light tracking-[2px] text-[#f0e6d3]">
            {themeName}
          </h1>
          <p className="text-[12px] text-[#f0e6d3]/60 mt-1">
            How different traditions reflect on this theme
          </p>
        </header>

        {/* Religion Cards */}
        <main className="flex-1 p-5 space-y-4">
          <p className="text-center text-[#f0e6d3]/70 text-sm italic mb-6">
            "We are not all that different."
          </p>

          {religions.map((religion, index) => {
            const config = RELIGION_CONFIG[religion]
            const content = contents.find(c => c.religion === religion)
            const isExpanded = expandedReligion === religion
            const isCurrent = religion === currentReligion

            return (
              <motion.div
                key={religion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`
                  rounded-xl overflow-hidden cursor-pointer transition-all
                  ${isCurrent ? 'ring-2 ring-[#c9a227]' : ''}
                `}
                data-religion={religion}
                onClick={() => setExpandedReligion(isExpanded ? null : religion)}
              >
                {/* Card Header */}
                <div className="bg-[var(--background)] p-4 flex items-center gap-3">
                  <span className="text-2xl">{config.icon}</span>
                  <div className="flex-1">
                    <h3 className="text-[var(--text)] font-medium">
                      {config.name}
                      {isCurrent && (
                        <span className="ml-2 text-[10px] bg-[var(--accent)] text-[var(--background)] px-2 py-0.5 rounded">
                          YOUR PATH
                        </span>
                      )}
                    </h3>
                    <p className="text-[11px] text-[var(--text)]/50">
                      {config.sourceLabel}
                    </p>
                  </div>
                  <span className="text-[var(--text)]/40 text-xl">
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>

                {/* Expanded Content */}
                {isExpanded && content && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-[var(--background)]/50 p-4 border-t border-white/10"
                  >
                    <p className="text-[var(--text)]/90 text-sm italic leading-relaxed mb-3">
                      "{content.original_text}"
                    </p>
                    <p className="text-[11px] text-[var(--accent)] text-right">
                      — {content.original_source}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </main>

        {/* Footer message */}
        <footer className="p-5 text-center border-t border-white/10">
          <p className="text-[#f0e6d3]/50 text-xs leading-relaxed">
            Different paths, shared wisdom.<br />
            May understanding bring peace.
          </p>
        </footer>
      </div>
    </div>
  )
}
