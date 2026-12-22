import { useCallback, useEffect, useState } from 'react'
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
    if (!isAnimating) return undefined

    const interval = window.setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1
        if (nextIndex >= greetings.length) {
          window.clearInterval(interval)
          setIsAnimating(false)
          if (onComplete) onComplete()
          return prevIndex
        }
        return nextIndex
      })
    }, intervalMs)

    return () => window.clearInterval(interval)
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
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return false
    }
    try {
      return sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1'
    } catch {
      return true
    }
  })

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, '1')
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible, dismiss])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={fullPage ? 'preloader-overlay is-full' : 'preloader-overlay'}
          initial={{ y: 0 }}
          exit={{ y: '-105%' }}
          transition={{ duration: 0.72, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismiss}
          role="button"
          tabIndex={0}
          aria-label="Skip intro greeting"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') dismiss()
          }}
        >
          <DynamicText
            onComplete={dismiss}
            greetingList={greetings}
            intervalMs={intervalMs}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
