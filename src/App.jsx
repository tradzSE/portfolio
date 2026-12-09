import { useEffect, useMemo, useRef, useState } from 'react'
import { photos, profile, projects } from './data'
import { supabase } from './lib/supabase'
import TopBar from './components/TopBar'
import ProfileHeader from './components/ProfileHeader'
import ProfileSidebar from './components/ProfileSidebar'
import ProjectPost from './components/ProjectPost'
import AboutTab from './components/AboutTab'
import ContactForm from './components/ContactForm'
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  LinkIcon,
  MessageIcon,
  PhotoIcon,
  RocketIcon,
} from './components/Icons'

const REACTIONS_KEY = 'ranier-fb-reactions'
const THEME_KEY = 'ranier-fb-theme'

export default function App() {
  const [activeTab, setActiveTab] = useState('posts')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [messengerOpen, setMessengerOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [reactionCounts, setReactionCounts] = useState({})
  const [reactionsLoading, setReactionsLoading] = useState(() => Boolean(supabase))
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const [highlightedProjectId, setHighlightedProjectId] = useState(null)
  const swipeStartXRef = useRef(null)

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  const [reactions, setReactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(REACTIONS_KEY) || '{}')
    } catch {
      return {}
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#242526' : '#ffffff')
    }
  }, [theme])

  useEffect(() => {
    localStorage.setItem(REACTIONS_KEY, JSON.stringify(reactions))
  }, [reactions])

  useEffect(() => {
    if (!supabase) return
    let active = true

    const loadReactions = async () => {
      try {
        const { data: reactionRows } = await supabase
          .from('project_reactions')
          .select('project_id, reaction_type, count')

        if (!active || !reactionRows) return

        const grouped = {}
        for (const row of reactionRows) {
          if (!grouped[row.project_id]) grouped[row.project_id] = {}
          if (row.count > 0) grouped[row.project_id][row.reaction_type] = row.count
        }
        setReactionCounts(grouped)
      } finally {
        if (active) setReactionsLoading(false)
      }
    }

    loadReactions()

    const channel = supabase
      .channel('project-reactions-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'project_reactions' },
        (payload) => {
          const row = payload.new || payload.old
          if (!row?.project_id || !row?.reaction_type) return

          setReactionCounts((prev) => {
            const projectMap = { ...(prev[row.project_id] || {}) }
            if (payload.eventType === 'DELETE' || !row.count || row.count <= 0) {
              delete projectMap[row.reaction_type]
            } else {
              projectMap[row.reaction_type] = row.count
            }
            return { ...prev, [row.project_id]: projectMap }
          })
        }
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [])

  const showToast = (msg) => {
    setToast(msg)
    window.clearTimeout(window.__fbToastTimer)
    window.__fbToastTimer = window.setTimeout(() => setToast(''), 2400)
  }

  const handleReact = async (projectId, nextType) => {
    const prevType = reactions[projectId] || null
    if (prevType === nextType) return

    setReactions((prev) => {
      const next = { ...prev }
      if (nextType) next[projectId] = nextType
      else delete next[projectId]
      return next
    })

    setReactionCounts((prev) => {
      const projectMap = { ...(prev[projectId] || {}) }
      if (prevType && projectMap[prevType]) {
        projectMap[prevType] = Math.max(0, projectMap[prevType] - 1)
        if (projectMap[prevType] === 0) delete projectMap[prevType]
      }
      if (nextType) {
        projectMap[nextType] = (projectMap[nextType] || 0) + 1
      }
      return { ...prev, [projectId]: projectMap }
    })

    if (supabase) {
      const { error } = await supabase.rpc('toggle_project_reaction', {
        p_project_id: projectId,
        p_prev_reaction: prevType,
        p_next_reaction: nextType,
      })
      if (error) {
        showToast('Could not sync reaction right now')
      }
    }
  }

  const handleShare = async (project) => {
    const shareUrl = project.url || `${window.location.origin}/#project-${project.id}`
    try {
      await navigator.clipboard.writeText(shareUrl)
      showToast(`Copied link for ${project.name}`)
    } catch {
      showToast(shareUrl)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 1800)
    } catch {
      showToast(profile.email)
    }
  }

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return projects.filter((project) => {
      if (statusFilter === 'live' && project.status !== 'Live') return false
      if (statusFilter === 'progress' && project.status !== 'In Progress') return false
      if (!q) return true
      const haystack = [
        project.name,
        project.subtitle,
        project.description,
        project.category,
        project.role,
        ...project.stack,
        ...project.features,
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [searchQuery, statusFilter])

  const switchTab = (tab) => {
    setActiveTab(tab)
    if (window.scrollY > 260) {
      const mainEl = document.getElementById('fb-main-content')
      if (mainEl) {
        mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  const handleTagFilter = (tag) => {
    setSearchQuery(tag)
    if (activeTab !== 'posts' && activeTab !== 'projects') {
      switchTab('posts')
    }
  }

  const handleJumpToProject = (projectId) => {
    setActiveTab('posts')
    setStatusFilter('all')
    setSearchQuery('')
    setHighlightedProjectId(projectId)
    window.setTimeout(() => {
      const el = document.getElementById(`project-${projectId}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 60)
    window.setTimeout(() => {
      setHighlightedProjectId((prev) => (prev === projectId ? null : prev))
    }, 2000)
  }

  useEffect(() => {
    if (lightboxIndex === null) return
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null)
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length))
      }
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % photos.length))
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxIndex])

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null

  return (
    <div className="fb-page">
      <TopBar
        activeTab={activeTab}
        onTabChange={switchTab}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onJumpToProject={handleJumpToProject}
      />

      <ProfileHeader
        activeTab={activeTab}
        onTabChange={switchTab}
        onOpenMessenger={() => setMessengerOpen(true)}
      />

      <main className="fb-main" id="fb-main-content">
        <div className="fb-tab-panel" key={activeTab}>
          {activeTab === 'posts' && (
            <div className="fb-timeline-grid">
              <ProfileSidebar
                onSeeAllSkills={() => setActiveTab('about')}
                onSeeAllPhotos={() => setActiveTab('photos')}
                onSelectPhoto={(index) => setLightboxIndex(index)}
                onSelectSkill={handleTagFilter}
              />

              <section className="fb-feed-col" aria-label="Project posts feed">
                <div className="fb-card">
                  <div className="fb-composer-top">
                    <img className="fb-composer-avatar" src={profile.avatar} alt="" />
                    <button
                      type="button"
                      className="fb-composer-pill"
                      onClick={() => setMessengerOpen(true)}
                    >
                      Write a message to Ranier...
                    </button>
                  </div>

                  <div className="fb-composer-actions">
                    <button
                      type="button"
                      className="fb-composer-action"
                      onClick={() => setStatusFilter('live')}
                    >
                      <span style={{ color: '#f3425f', display: 'inline-flex' }}><RocketIcon size={18} /></span>
                      <span>Live ({projects.filter((p) => p.status === 'Live').length})</span>
                    </button>
                    <button
                      type="button"
                      className="fb-composer-action"
                      onClick={() => setActiveTab('photos')}
                    >
                      <span style={{ color: '#45bd62', display: 'inline-flex' }}><PhotoIcon size={18} /></span>
                      <span>Project Photos</span>
                    </button>
                    <button
                      type="button"
                      className="fb-composer-action"
                      onClick={() => setMessengerOpen(true)}
                    >
                      <span style={{ color: '#0866ff', display: 'inline-flex' }}><MessageIcon size={18} /></span>
                      <span>Hire / Collaborate</span>
                    </button>
                  </div>
                </div>

                <div className="fb-card" style={{ padding: '12px 16px' }}>
                  <div className="fb-filter-row" style={{ paddingTop: 0 }}>
                    <h2 className="fb-card-title" style={{ fontSize: '18px' }}>Posts</h2>
                    <div className="fb-filter-pills" role="group" aria-label="Filter posts by status">
                      <button
                        type="button"
                        className={`fb-filter-chip ${statusFilter === 'all' ? 'is-active' : ''}`}
                        onClick={() => setStatusFilter('all')}
                      >
                        All ({projects.length})
                      </button>
                      <button
                        type="button"
                        className={`fb-filter-chip ${statusFilter === 'live' ? 'is-active' : ''}`}
                        onClick={() => setStatusFilter('live')}
                      >
                        Live ({projects.filter((p) => p.status === 'Live').length})
                      </button>
                      <button
                        type="button"
                        className={`fb-filter-chip ${statusFilter === 'progress' ? 'is-active' : ''}`}
                        onClick={() => setStatusFilter('progress')}
                      >
                        In Progress ({projects.filter((p) => p.status === 'In Progress').length})
                      </button>
                    </div>
                  </div>
                  {searchQuery && (
                    <div style={{ marginTop: '8px' }}>
                      <button
                        type="button"
                        className="fb-card-link"
                        onClick={() => setSearchQuery('')}
                      >
                        Clear filter: &ldquo;{searchQuery}&rdquo; ×
                      </button>
                    </div>
                  )}
                </div>

                {filteredProjects.length === 0 ? (
                  <div className="fb-card" style={{ textAlign: 'center', padding: '32px 16px' }}>
                    <p style={{ margin: '0 0 12px', color: 'var(--fb-text-secondary)' }}>
                      No project posts match &ldquo;{searchQuery}&rdquo;.
                    </p>
                    <button
                      type="button"
                      className="fb-btn fb-btn-secondary"
                      onClick={() => {
                        setSearchQuery('')
                        setStatusFilter('all')
                      }}
                    >
                      Reset filters
                    </button>
                  </div>
                ) : (
                  filteredProjects.map((project) => (
                    <ProjectPost
                      key={project.id}
                      project={project}
                      reaction={reactions[project.id] || null}
                      reactionCounts={reactionCounts[project.id] || {}}
                      reactionsLoading={reactionsLoading}
                      isPinned={project.id === 'seed-track'}
                      isHighlighted={highlightedProjectId === project.id}
                      onReact={handleReact}
                      onShare={handleShare}
                      onTagClick={handleTagFilter}
                    />
                  ))
                )}
              </section>
            </div>
          )}

          {activeTab === 'about' && (
            <AboutTab onOpenMessenger={() => setMessengerOpen(true)} />
          )}

          {activeTab === 'projects' && (
            <section className="fb-feed-col" style={{ maxWidth: '720px', margin: '0 auto' }} aria-label="All projects">
              <div className="fb-card">
                <div className="fb-card-header" style={{ marginBottom: 0 }}>
                  <h2 className="fb-card-title">All Projects ({filteredProjects.length})</h2>
                  {searchQuery && (
                    <button type="button" className="fb-card-link" onClick={() => setSearchQuery('')}>
                      Clear &ldquo;{searchQuery}&rdquo; ×
                    </button>
                  )}
                </div>
              </div>

              {filteredProjects.map((project) => (
                <ProjectPost
                  key={project.id}
                  project={project}
                  reaction={reactions[project.id] || null}
                  reactionCounts={reactionCounts[project.id] || {}}
                  reactionsLoading={reactionsLoading}
                  onReact={handleReact}
                  onShare={handleShare}
                  onTagClick={handleTagFilter}
                />
              ))}
            </section>
          )}

          {activeTab === 'photos' && (
            <section className="fb-card" aria-label="Project photos">
              <div className="fb-card-header">
                <h2 className="fb-card-title">Photos ({photos.length})</h2>
                <button type="button" className="fb-card-link" onClick={() => setActiveTab('posts')}>
                  Back to Posts
                </button>
              </div>
              <div className="fb-photos-page-grid">
                {photos.map((photo, index) => (
                  <button
                    type="button"
                    className="fb-photos-page-card"
                    key={photo.id}
                    onClick={() => setLightboxIndex(index)}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <div className="fb-photos-page-label">{photo.label}</div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeTab === 'contact' && (
            <section className="fb-contact-grid" aria-label="Contact Ranier">
              <div className="fb-card">
                <div className="fb-card-header">
                  <h2 className="fb-card-title">Send a message</h2>
                </div>
                <ContactForm idPrefix="tab-contact" />
              </div>

              <div className="fb-card">
                <div className="fb-card-header">
                  <h2 className="fb-card-title">Direct Contact</h2>
                </div>
                <p style={{ margin: '0 0 12px', fontSize: '15px' }}>{profile.email}</p>
                <button
                  type="button"
                  className="fb-btn fb-btn-secondary"
                  style={{ width: '100%', marginBottom: '18px' }}
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? 'Email copied!' : 'Copy email address'}
                </button>

                <ul className="fb-intro-list">
                  <li className="fb-intro-item">
                    <LinkIcon size={18} />
                    <a href={profile.github} target="_blank" rel="noreferrer">{profile.githubLabel}</a>
                  </li>
                  <li className="fb-intro-item">
                    <LinkIcon size={18} />
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a>
                  </li>
                </ul>

                <a
                  className="fb-btn fb-btn-secondary"
                  style={{ width: '100%', marginTop: '16px' }}
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <DownloadIcon size={16} />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </section>
          )}
        </div>
      </main>

      {!messengerOpen && (
        <button
          type="button"
          className="fb-floating-chathead"
          aria-label="Message Ranier Teraldico"
          title="Message Ranier"
          onClick={() => setMessengerOpen(true)}
        >
          <img src={profile.avatar} alt="" />
          <span className="fb-floating-online" aria-hidden="true" />
          <span className="fb-floating-badge" aria-hidden="true">
            <MessageIcon size={12} />
          </span>
        </button>
      )}

      {messengerOpen && (
        <aside className="fb-messenger-drawer" aria-label="Message Ranier">
          <div className="fb-messenger-head">
            <div className="fb-messenger-user">
              <div className="fb-msg-avatar-wrap">
                <img className="fb-mini-avatar" src={profile.avatar} alt="" style={{ width: 34, height: 34 }} />
                <span className="fb-msg-online-dot" aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14.5px', lineHeight: 1.2 }}>{profile.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--fb-text-secondary)' }}>Active now</div>
              </div>
            </div>

            <button
              type="button"
              className="fb-post-menu-btn"
              aria-label="Close message drawer"
              onClick={() => setMessengerOpen(false)}
            >
              <CloseIcon size={18} />
            </button>
          </div>

          <div className="fb-messenger-body">
            <ContactForm compact idPrefix="drawer-contact" />
          </div>
        </aside>
      )}

      {activePhoto && (
        <div
          className="fb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            swipeStartXRef.current = e.touches[0]?.clientX ?? null
          }}
          onTouchEnd={(e) => {
            if (swipeStartXRef.current === null) return
            const endX = e.changedTouches[0]?.clientX
            if (typeof endX === 'number') {
              const delta = endX - swipeStartXRef.current
              if (delta > 50) {
                setLightboxIndex((i) => (i - 1 + photos.length) % photos.length)
              } else if (delta < -50) {
                setLightboxIndex((i) => (i + 1) % photos.length)
              }
            }
            swipeStartXRef.current = null
          }}
        >
          <button
            type="button"
            className="fb-lightbox-close"
            aria-label="Close photo viewer"
            onClick={() => setLightboxIndex(null)}
          >
            <CloseIcon size={22} />
          </button>

          <button
            type="button"
            className="fb-lightbox-nav is-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i - 1 + photos.length) % photos.length)
            }}
          >
            <ChevronLeftIcon size={24} />
          </button>

          <div className="fb-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <div className="fb-lightbox-caption">
              <div>
                <strong>{activePhoto.label}</strong>
                <span>{activePhoto.alt}</span>
              </div>
              <span className="fb-lightbox-counter">
                {lightboxIndex + 1} / {photos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="fb-lightbox-nav is-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation()
              setLightboxIndex((i) => (i + 1) % photos.length)
            }}
          >
            <ChevronRightIcon size={24} />
          </button>
        </div>
      )}

      {toast && (
        <div className="fb-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}
