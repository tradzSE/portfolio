export const REACTIONS = [
  { id: 'like', label: 'Like', color: '#0866ff' },
  { id: 'love', label: 'Love', color: '#f33e58' },
  { id: 'care', label: 'Care', color: '#f59e0b' },
  { id: 'haha', label: 'Haha', color: '#f59e0b' },
  { id: 'wow', label: 'Wow', color: '#f59e0b' },
  { id: 'sad', label: 'Sad', color: '#f59e0b' },
  { id: 'angry', label: 'Angry', color: '#e9710f' },
  { id: 'star', label: 'Star', color: '#d97706' },
]

export function ReactionBadge({ type, size = 38 }) {
  switch (type) {
    case 'like':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-like-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#18afff" />
              <stop offset="100%" stopColor="#0866ff" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-like-g)" />
          <path
            d="M11.5 18.5h3.2v10h-3.2a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Zm5.2 0 3.1-7.1a1.9 1.9 0 0 1 3.4 1.3l-.7 3.8h5.1a2 2 0 0 1 1.95 2.45l-1.5 6.8A2.2 2.2 0 0 1 25.9 28.5h-9.2v-10Z"
            fill="#fff"
          />
        </svg>
      )
    case 'love':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-love-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff6b81" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-love-g)" />
          <path
            d="M20 30.2s-8.8-5.4-8.8-12.1a5.1 5.1 0 0 1 8.8-3.5 5.1 5.1 0 0 1 8.8 3.5c0 6.7-8.8 12.1-8.8 12.1Z"
            fill="#fff"
          />
        </svg>
      )
    case 'care':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-face-care" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe169" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-face-care)" />
          <circle cx="14.5" cy="14.5" r="2" fill="#2c1b0e" />
          <circle cx="25.5" cy="14.5" r="2" fill="#2c1b0e" />
          <path d="M12.5 11.2c1.2-.9 2.8-.9 4 0M23.5 11.2c1.2-.9 2.8-.9 4 0" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M17.5 18.2c1.5.7 3.5.7 5 0" stroke="#78350f" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M20 33.5s-6.8-4.2-6.8-9.2a3.9 3.9 0 0 1 6.8-2.6 3.9 3.9 0 0 1 6.8 2.6c0 5-6.8 9.2-6.8 9.2Z" fill="#ef4444" />
          <ellipse cx="12" cy="25.5" rx="3.2" ry="2.1" transform="rotate(-20 12 25.5)" fill="#fbbf24" stroke="#d97706" strokeWidth="0.9" />
          <ellipse cx="28" cy="25.5" rx="3.2" ry="2.1" transform="rotate(20 28 25.5)" fill="#fbbf24" stroke="#d97706" strokeWidth="0.9" />
        </svg>
      )
    case 'haha':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-face-haha" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe169" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-face-haha)" />
          <path d="M11.5 15.5c1.5-2 3.8-2 5.2 0M23.3 15.5c1.5-2 3.8-2 5.2 0" stroke="#2c1b0e" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M11.2 20.5h17.6c-.4 6-4.2 9.8-8.8 9.8s-8.4-3.8-8.8-9.8Z" fill="#451a03" />
          <path d="M14.5 27.6c1.5-1.6 3.5-2.3 5.5-2.3s4 .7 5.5 2.3c-1.4 1.6-3.3 2.5-5.5 2.5s-4.1-.9-5.5-2.5Z" fill="#ef4444" />
        </svg>
      )
    case 'wow':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-face-wow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe169" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-face-wow)" />
          <path d="M12 10.8c1.4-1.2 3.2-1.2 4.6 0M23.4 10.8c1.4-1.2 3.2-1.2 4.6 0" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="14.5" cy="15.5" r="2.2" fill="#2c1b0e" />
          <circle cx="25.5" cy="15.5" r="2.2" fill="#2c1b0e" />
          <ellipse cx="20" cy="25.8" rx="4.2" ry="5.6" fill="#451a03" />
        </svg>
      )
    case 'sad':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-face-sad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffe169" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-face-sad)" />
          <path d="M11.5 13.5c1.5-.3 3-.9 4.2-1.8M28.5 13.5c-1.5-.3-3-.9-4.2-1.8" stroke="#92400e" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <circle cx="14.5" cy="17.5" r="2" fill="#2c1b0e" />
          <circle cx="25.5" cy="17.5" r="2" fill="#2c1b0e" />
          <path d="M15.2 26.8c1.3-1.8 3-2.5 4.8-2.5s3.5.7 4.8 2.5" stroke="#451a03" strokeWidth="2.1" strokeLinecap="round" fill="none" />
          <path d="M11.5 22.5s2.8 4 2.8 6a2.8 2.8 0 1 1-5.6 0c0-2 2.8-6 2.8-6Z" fill="#38bdf8" />
        </svg>
      )
    case 'angry':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-face-angry" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff9f43" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-face-angry)" />
          <path d="M11 14.5 17 17M29 14.5 23 17" stroke="#450a0a" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14.5" cy="19" r="2" fill="#1f2937" />
          <circle cx="25.5" cy="19" r="2" fill="#1f2937" />
          <path d="M15 27.5c1.5-1.1 3.2-1.5 5-1.5s3.5.4 5 1.5" stroke="#450a0a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      )
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
          <defs>
            <linearGradient id="fb-star-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="20" r="20" fill="url(#fb-star-g)" />
          <path
            d="m20 9.5 3.1 6.3 6.95 1.01-5.02 4.9 1.19 6.92L20 25.36l-6.22 3.27 1.19-6.92-5.02-4.9 6.95-1.01L20 9.5Z"
            fill="#fff"
          />
        </svg>
      )
    default:
      return null
  }
}
