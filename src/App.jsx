import { Suspense, lazy, useEffect, useState } from 'react'
import { profile, projects } from './data'
import Sidebar from './components/Sidebar'
import GreetingPreloader from './components/ui/greeting-preloader'
import OverviewPage from './components/OverviewPage'

const ProjectsSection = lazy(() => import('./components/ProjectsSection'))
const SkillsSection = lazy(() => import('./components/SkillsSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))

const THEME_KEY = 'ranier-portfolio-theme'
const VALID_PAGES = new Set(['overview', 'projects', 'skills', 'contact'])
const VALID_PROJECT_IDS = new Set(projects.map((p) => p.id))

const PAGE_TITLES = {
  overview: 'Ranier Teraldico | Software Engineer Portfolio',
  projects: 'Projects | Ranier Teraldico',
  skills: 'Skills | Ranier Teraldico',
  contact: 'Contact | Ranier Teraldico',
}

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '').toLowerCase()
  const [pagePart, subPart] = raw.split('/')
  const page = VALID_PAGES.has(pagePart) ? pagePart : 'overview'
  const projectId = page === 'projects' && VALID_PROJECT_IDS.has(subPart) ? subPart : null
  return { page, projectId }
}

export default function App() {
  const initial = parseHash()
  const [activePage, setActivePage] = useState(initial.page)
  const [selectedProjectId, setSelectedProjectId] = useState(initial.projectId || projects[0].id)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(THEME_KEY, theme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#fafafa')
    }
  }, [theme])

  useEffect(() => {
    if (activePage === 'projects') {
      const activeProject = projects.find((p) => p.id === selectedProjectId)
      document.title = activeProject
        ? `${activeProject.name} | Projects | Ranier Teraldico`
        : PAGE_TITLES.projects
      return
    }
    document.title = PAGE_TITLES[activePage] || PAGE_TITLES.overview
  }, [activePage, selectedProjectId])

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash()
      setActivePage(next.page)
      if (next.projectId) {
        setSelectedProjectId(next.projectId)
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigateTo = (page, projectId = null) => {
    if (!VALID_PAGES.has(page)) return
    setActivePage(page)
    if (projectId && VALID_PROJECT_IDS.has(projectId)) {
      setSelectedProjectId(projectId)
    }
    const targetHash =
      page === 'projects' && projectId && VALID_PROJECT_IDS.has(projectId)
        ? `#projects/${projectId}`
        : `#${page}`
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectProject = (projectId) => {
    setSelectedProjectId(projectId)
    const targetHash = `#projects/${projectId}`
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash)
    }
  }

  return (
    <>
      <GreetingPreloader />
      <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => navigateTo(page)}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <div className="app-main">
        <main className="page-container">
          <Suspense fallback={null}>
            {activePage === 'overview' && <OverviewPage onNavigate={navigateTo} />}
            {activePage === 'projects' && (
              <ProjectsSection
                selectedId={selectedProjectId}
                onSelectProject={handleSelectProject}
              />
            )}
            {activePage === 'skills' && <SkillsSection />}
            {activePage === 'contact' && <ContactSection />}
          </Suspense>
        </main>

        <footer className="site-footer">
          <div className="page-container footer-inner">
            <span>
              {profile.name} | {profile.role} | {profile.location}
            </span>
            <span>{profile.websiteLabel}</span>
          </div>
        </footer>
      </div>
    </div>
    </>
  )
}
