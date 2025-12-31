'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// In production, these would come from Supabase meditation pool
const MEDITATION_IMAGES = [
  // These will be populated from the shared pool (12 images × 5 religions = 60)
  // For now, using placeholders
]

interface ReflectionModeProps {
  onClose: () => void
}

export function ReflectionMode({ onClose }: ReflectionModeProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(5 * 60) // 5 minutes in seconds
  const [isActive, setIsActive] = useState(true)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Shuffle images on mount
  const [shuffledImages, setShuffledImages] = useState<string[]>([])
  
  useEffect(() => {
    // In production, fetch from Supabase meditation pool
    // For demo, create placeholder array
    const placeholders = Array.from({ length: 60 }, (_, i) => 
      `https://picsum.photos/seed/${i + 100}/800/600`
    )
    
    // Fisher-Yates shuffle
    const shuffled = [...placeholders]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    setShuffledImages(shuffled)
  }, [])

  // Image rotation - 4 seconds per image
  const nextImage = useCallback(() => {
    setCurrentImageIndex(prev => (prev + 1) % shuffledImages.length)
  }, [shuffledImages.length])

  useEffect(() => {
    if (!isActive || shuffledImages.length === 0) return
    
    const timer = setInterval(nextImage, 4000)
    return () => clearInterval(timer)
  }, [isActive, shuffledImages.length, nextImage])

  // Countdown timer
  useEffect(() => {
    if (!isActive || timeRemaining <= 0) return

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setIsActive(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isActive, timeRemaining])

  // Start audio on mount
  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = 0.5
      audio.play().catch(console.error)
    }

    return () => {
      if (audio) {
        audio.pause()
      }
    }
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleEnd = () => {
    if (audioRef.current) {
      audioRef.current.pause()
    }
    onClose()
  }

  return (
    <div className="meditation-overlay">
      {/* Background music - will be replaced with Supabase URL */}
      <audio 
        ref={audioRef} 
        src="/meditation-music.mp3" 
        loop 
        preload="auto"
      />

      {/* Image display with fade transitions */}
      <AnimatePresence mode="wait">
        {shuffledImages.length > 0 && (
          <motion.img
            key={currentImageIndex}
            src={shuffledImages[currentImageIndex]}
            alt="Meditation"
            className="meditation-image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        )}
      </AnimatePresence>

      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

      {/* Timer display */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-white/80 text-lg tracking-[4px]">
        {formatTime(timeRemaining)}
      </div>

      {/* Close/End button */}
      <button
        onClick={handleEnd}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/10 hover:bg-white/20 
                   text-white/80 px-6 py-3 rounded-full text-sm tracking-wider
                   backdrop-blur-sm transition-all"
      >
        {timeRemaining === 0 ? 'Reflection Complete' : 'End Reflection'}
      </button>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
        <div 
          className="h-full bg-white/40 transition-all duration-1000"
          style={{ width: `${((300 - timeRemaining) / 300) * 100}%` }}
        />
      </div>
    </div>
  )
}
