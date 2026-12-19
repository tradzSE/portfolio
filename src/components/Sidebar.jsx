import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Briefcase,
  Download,
  Home,
  Mail,
  MessageSquare,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './Icons'
import { profile } from '../data'
import {
  DesktopSidebar,
  MobileSidebar,
  Sidebar as SidebarRoot,
  SidebarLink,
  useSidebar,
} from './ui/sidebar'

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'projects', label: 'Projects', count: '6', icon: Briefcase },
  { id: 'skills', label: 'Skills', count: '9', icon: ShieldCheck },
  { id: 'contact', label: 'About & Contact', icon: MessageSquare },
]

function SidebarContent({ activePage, onNavigate, theme, onToggleTheme }) {
  const { open } = useSidebar()

  return (
    <div className="ui-sidebar-inner">
      <div className="ui-sidebar-top">
        <button
          type="button"
          className="ui-sidebar-profile"
          onClick={() => onNavigate('overview')}
        >
          <img className="sidebar-avatar" src={profile.avatar} alt={profile.name} />
          <motion.div
            initial={false}
            animate={{
              opacity: open ? 1 : 0,
              width: open ? 'auto' : 0,
            }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="ui-sidebar-profile-text"
          >
            <span className="sidebar-name">{profile.name}</span>
            <span className="sidebar-role">{profile.role}</span>
          </motion.div>
        </button>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <SidebarLink
                key={item.id}
                icon={<Icon size={18} strokeWidth={1.9} />}
                label={item.label}
                badge={item.count}
                active={activePage === item.id}
                onClick={() => onNavigate(item.id)}
              />
            )
          })}
        </nav>
      </div>

      <div className="ui-sidebar-bottom">
        <SidebarLink
          icon={<Download size={18} strokeWidth={1.9} />}
          label="Download Resume (PDF)"
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="ui-sidebar-resume"
        />
        <SidebarLink
          icon={<GitHubIcon size={18} />}
          label="GitHub"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        />
        <SidebarLink
          icon={<LinkedInIcon size={18} />}
          label="LinkedIn"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        />
        <SidebarLink
          icon={<Mail size={18} strokeWidth={1.9} />}
          label="Email"
          href={`mailto:${profile.email}`}
        />
        <SidebarLink
          icon={theme === 'dark' ? <Sun size={18} strokeWidth={1.9} /> : <Moon size={18} strokeWidth={1.9} />}
          label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          onClick={onToggleTheme}
        />
      </div>
    </div>
  )
}

export default function Sidebar({ activePage, onNavigate, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)

  return (
    <SidebarRoot open={open} setOpen={setOpen}>
      <DesktopSidebar>
        <SidebarContent
          activePage={activePage}
          onNavigate={onNavigate}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </DesktopSidebar>

      <MobileSidebar
        brand={
          <button
            type="button"
            className="brand-btn"
            onClick={() => onNavigate('overview')}
          >
            <img className="brand-avatar" src={profile.avatar} alt={profile.name} />
            <span>{profile.name}</span>
          </button>
        }
        headerActions={
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        }
      >
        <SidebarContent
          activePage={activePage}
          onNavigate={onNavigate}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
      </MobileSidebar>
    </SidebarRoot>
  )
}
