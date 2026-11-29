import { profile } from '../data'
import {
  BriefcaseIcon,
  HomeIcon,
  MessageIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
  UserIcon,
} from './Icons'

const navItems = [
  { id: 'posts', label: 'Posts', icon: HomeIcon },
  { id: 'about', label: 'About', icon: UserIcon },
  { id: 'projects', label: 'Projects', icon: BriefcaseIcon },
  { id: 'contact', label: 'Contact', icon: MessageIcon },
]

export default function TopBar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
  onOpenMessenger,
}) {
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

        <div className="fb-search-box">
          <SearchIcon size={17} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects or tech stack"
          />
          {searchQuery && (
            <button
              type="button"
              className="fb-search-clear"
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
            >
              ×
            </button>
          )}
        </div>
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
        <button
          type="button"
          className="fb-icon-circle has-badge"
          aria-label="Open quick message"
          title="Message Ranier"
          onClick={onOpenMessenger}
        >
          <MessageIcon size={19} />
        </button>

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
