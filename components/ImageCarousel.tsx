'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ImageCarouselProps {
  images: string[]
  isPlaying: boolean
  intervalMs?: number
}

export function ImageCarousel({ images, isPlaying, intervalMs = 2000 }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextImage = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % images.length)
  }, [images.length])

  useEffect(() => {
    if (!isPlaying || images.length === 0) return

    const timer = setInterval(nextImage, intervalMs)
    return () => clearInterval(timer)
  }, [isPlaying, images.length, intervalMs, nextImage])

  // Reset to first image when not playing
  useEffect(() => {
    if (!isPlaying) {
      setCurrentIndex(0)
    }
  }, [isPlaying])

  if (images.length === 0) {
    return (
      <div className="w-full aspect-video bg-gradient-to-br from-[#2d1f3d] to-[#1a3a4a] flex items-center justify-center">
        <div className="text-center text-[var(--text)]/30">
          <div className="text-5xl mb-2">☸</div>
          <div className="text-[11px] uppercase tracking-wider">Images will appear here</div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full aspect-video bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Reflection image ${currentIndex + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>

      {/* Carousel dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 carousel-dots">
        {images.slice(0, 10).map((_, idx) => (
          <span 
            key={idx} 
            className={`dot ${idx === currentIndex % 10 ? 'active' : ''}`}
          />
        ))}
        {images.length > 10 && (
          <span className="text-[10px] text-white/50 ml-1">+{images.length - 10}</span>
        )}
      </div>

      {/* Progress indicator */}
      {isPlaying && (
        <div className="absolute top-3 right-3 bg-black/50 px-2 py-1 rounded text-[10px] text-white/70">
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  )
}
