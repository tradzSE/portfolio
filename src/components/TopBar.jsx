import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'
import {
  BellIcon,
  BriefcaseIcon,
  HomeIcon,
  MessageIcon,
  MoonIcon,
  MoreIcon,
  RocketIcon,
  SunIcon,
  UserIcon,
} from './Icons'

const navItems = [
  { id: 'posts', label: 'Posts', icon: HomeIcon },
  { id: 'about', label: 'About', icon: UserIcon },
  { id: 'projects', label: 'Projects', icon: BriefcaseIcon },
  { id: 'contact', label: 'Contact', icon: MessageIcon },
]

const initialNotifications = [
  {
    id: 'servicesure',
    title: 'Built ServiceSure: 3D Multiplayer Philippine Civil Service Exam Reviewer.',
    time: 'Live · Next.js, Three.js & Supabase',
    badgeColor: '#1d4ed8',
    badgeType: 'launch',
    unread: true,
  },
  {
    id: 'seed-track',
    title: 'Leading SEED-TRACK for PhilRice Genebank.',
    time: 'Current · In Progress',
    badgeColor: '#15803d',
    badgeType: 'work',
    unread: true,
  },
  {
    id: 'resuma',
    title: 'Launched Resuma: Real-time Resume Builder with PDF & DOCX export.',
    time: 'Live · Next.js & TypeScript',
    badgeColor: '#0866ff',
    badgeType: 'launch',
    unread: true,
  },
  {
    id: 'kwenta',
    title: 'Shipped Kwenta: Mobile-first GWA Calculator for PH students.',
    time: 'Live · Next.js & Vitest',
    badgeColor: '#0d9488',
    badgeType: 'launch',
    unread: true,
  },
  {
    id: 'draftix',
    title: 'Built Draftix.tech: Competitive toolkit for Valorant teams.',
    time: 'Live · React & Supabase',
    badgeColor: '#dc2626',
    badgeType: 'launch',
    unread: false,
  },
]

export default function TopBar({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
  onJumpToProject,
}) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [notifFilter, setNotifFilter] = useState('all')
  const [notifItems, setNotifItems] = useState(initialNotifications)
  const notifRef = useRef(null)

  const unreadCount = notifItems.filter((n) => n.unread).length
  const visibleNotifs =
    notifFilter === 'unread' ? notifItems.filter((n) => n.unread) : notifItems

  useEffect(() => {
    if (!notifOpen) return
    const handleOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') setNotifOpen(false)
    }
    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [notifOpen])

  const handleNotifClick = (id) => {
    setNotifItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    )
    setNotifOpen(false)
    onJumpToProject(id)
  }

  const markAllRead = () => {
    setNotifItems((prev) => prev.map((item) => ({ ...item, unread: false })))
  }

  return (
    <header className="fb-topbar">
      <div className="fb-topbar-left">
        <button
          type="button"
          className="fb-brand-mark"
          aria-label="Ranier Teraldico home"
          onClick={() => {
            onTabChange('posts')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <circle cx="20" cy="20" r="20" fill="currentColor" />
            <path
              d="M14.2 29V11.2h6.9c2.1 0 3.74.5 4.92 1.5 1.18 1 1.77 2.38 1.77 4.14 0 1.24-.32 2.3-.95 3.17-.63.87-1.52 1.48-2.66 1.83L28.3 29h-4.12l-3.64-6.48h-2.68V29H14.2Zm3.66-9.42h2.96c1.04 0 1.84-.22 2.38-.66.55-.44.82-1.08.82-1.92 0-.84-.27-1.48-.82-1.91-.54-.44-1.34-.66-2.38-.66h-2.96v5.15Z"
              fill="#ffffff"
            />
          </svg>
        </button>
      </div>

      <nav className="fb-topbar-center" aria-label="Primary navigation">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              className={`fb-nav-tab ${active ? 'is-active' : ''}`}
              aria-label={item.label}
              title={item.label}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={22} />
            </button>
          )
        })}
      </nav>

      <div className="fb-topbar-right">
        <div className="fb-notif-wrap" ref={notifRef}>
          <button
            type="button"
            className={`fb-icon-circle ${unreadCount > 0 ? 'has-notif' : ''} ${notifOpen ? 'is-open' : ''}`}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            title="Notifications"
            onClick={() => setNotifOpen((prev) => !prev)}
          >
            <BellIcon size={19} />
            {unreadCount > 0 && (
              <span className="fb-notif-count" aria-hidden="true">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div className="fb-notif-menu" role="dialog" aria-label="Notifications">
              <div className="fb-notif-top">
                <h2 className="fb-notif-header">Notifications</h2>
                <button
                  type="button"
                  className="fb-post-menu-btn"
                  title="Mark all as read"
                  aria-label="Mark all notifications as read"
                  onClick={markAllRead}
                >
                  <MoreIcon size={18} />
                </button>
              </div>

              <div className="fb-notif-tabs" role="tablist" aria-label="Filter notifications">
                <button
                  type="button"
                  role="tab"
                  aria-selected={notifFilter === 'all'}
                  className={`fb-filter-chip ${notifFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setNotifFilter('all')}
                >
                  All
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={notifFilter === 'unread'}
                  className={`fb-filter-chip ${notifFilter === 'unread' ? 'is-active' : ''}`}
                  onClick={() => setNotifFilter('unread')}
                >
                  Unread
                </button>
              </div>

              <div className="fb-notif-section-row">
                <span>Recent</span>
                <button
                  type="button"
                  className="fb-card-link"
                  style={{ fontSize: '13.5px', padding: '4px 6px' }}
                  onClick={() => {
                    setNotifOpen(false)
                    onTabChange('projects')
                  }}
                >
                  See all
                </button>
              </div>

              <div className="fb-notif-list">
                {visibleNotifs.length === 0 ? (
                  <p className="fb-notif-empty">No unread notifications.</p>
                ) : (
                  visibleNotifs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`fb-notif-item ${item.unread ? 'is-unread' : ''}`}
                      onClick={() => handleNotifClick(item.id)}
                    >
                      <div className="fb-notif-avatar-wrap">
                        <img className="fb-notif-avatar" src={profile.avatar} alt="" />
                        <span
                          className="fb-notif-type-badge"
                          style={{ background: item.badgeColor }}
                          aria-hidden="true"
                        >
                          {item.badgeType === 'work' ? (
                            <BriefcaseIcon size={12} />
                          ) : (
                            <RocketIcon size={12} />
                          )}
                        </span>
                      </div>

                      <div className="fb-notif-body">
                        <div className="fb-notif-title">{item.title}</div>
                        <div className="fb-notif-meta">{item.time}</div>
                      </div>

                      {item.unread && <span className="fb-notif-unread-dot" aria-label="Unread" />}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          className="fb-icon-circle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          onClick={onToggleTheme}
        >
          {theme === 'dark' ? <SunIcon size={19} /> : <MoonIcon size={19} />}
        </button>

        <button
          type="button"
          className="fb-mini-profile"
          onClick={() => {
            onTabChange('posts')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img className="fb-mini-avatar" src={profile.avatar} alt="" />
          <span>Ranier</span>
        </button>
      </div>
    </header>
  )
}
