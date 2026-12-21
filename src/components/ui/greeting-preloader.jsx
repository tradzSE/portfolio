import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { AnimatePresence, motion } from 'framer-motion'

const defaultGreetings = [
  { text: 'Hello', language: 'English' },
  { text: 'Kumusta', language: 'Filipino' },
  { text: 'Bonjour', language: 'French' },
  { text: 'Hola', language: 'Spanish' },
  { text: 'こんにちは', language: 'Japanese' },
]

function DynamicText({ onComplete, greetingList, intervalMs = 450 }) {
  const greetings =
    greetingList && greetingList.length > 0 ? greetingList : defaultGreetings

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    if (!isAnimating) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1
        if (nextIndex >= greetings.length) {
          clearInterval(interval)
          setIsAnimating(false)
          if (onComplete) onComplete()
          return prevIndex
        }
        return nextIndex
      })
    }, intervalMs)

    return () => clearInterval(interval)
  }, [isAnimating, greetings, onComplete, intervalMs])

  return (
    <section
      className="preloader-section"
      aria-label="Rapid greetings in different languages"
    >
      <div className="preloader-stage">
        {isAnimating ? (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              className="preloader-word"
              aria-live="off"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -60, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
            >
              <span className="preloader-dot" aria-hidden="true" />
              <span>{greetings[currentIndex].text}</span>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="preloader-word">
            <span className="preloader-dot" aria-hidden="true" />
            <span>{greetings[currentIndex].text}</span>
          </div>
        )}
      </div>
    </section>
  )
}

const PRELOADER_SESSION_KEY = 'ranier-preloader-seen'

export default function GreetingPreloader({
  greetings,
  intervalMs = 450,
  fullPage = true,
}) {
  const overlayRef = useRef(null)
  const [done, setDone] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true
    try {
      return sessionStorage.getItem(PRELOADER_SESSION_KEY) === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const overlay = overlayRef.current
    if (!overlay || done) return
    gsap.set(overlay, { y: 0 })
  }, [done])

  const handleComplete = () => {
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, '1')
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }

    const overlay = overlayRef.current
    if (!overlay) {
      setDone(true)
      return
    }

    gsap.to(overlay, {
      yPercent: -110,
      duration: 0.95,
      delay: 0.25,
      ease: 'power2.out',
      onComplete: () => setDone(true),
    })
  }

  if (done) return null

  return (
    <div
      ref={overlayRef}
      className={fullPage ? 'preloader-overlay is-full' : 'preloader-overlay'}
    >
      <DynamicText
        onComplete={handleComplete}
        greetingList={greetings}
        intervalMs={intervalMs}
      />
    </div>
  )
}
