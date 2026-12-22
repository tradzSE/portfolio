import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data'
import { ExternalLinkIcon } from './Icons'
import { RollingTextList } from './ui/rolling-list'

function matchesCategory(project, categoryId) {
  if (categoryId === 'live') return project.status === 'Live'
  if (categoryId === 'lead') return project.role.toLowerCase().includes('lead')
  if (categoryId === '3d') return project.stack.some((s) => s.toLowerCase().includes('three'))
  return true
}

const categories = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live Products' },
  { id: 'lead', label: 'Leadership' },
  { id: '3d', label: '3D & Realtime' },
].map((cat) => ({
  ...cat,
  count: projects.filter((p) => matchesCategory(p, cat.id)).length,
}))

export default function ProjectsSection({ selectedId, onSelectProject }) {
  const [filter, setFilter] = useState('all')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => matchesCategory(project, filter))
  }, [filter])

  useEffect(() => {
    if (filteredProjects.length > 0 && !filteredProjects.some((p) => p.id === selectedId)) {
      onSelectProject(filteredProjects[0].id)
    }
  }, [filteredProjects, selectedId, onSelectProject])

  const activeProject =
    filteredProjects.find((p) => p.id === selectedId) || filteredProjects[0] || null

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Selected Work</h1>
          <p className="section-desc">
            Select any project from the index to inspect its architecture, role, and shipped outcomes.
          </p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`filter-pill ${filter === cat.id ? 'is-active' : ''}`}
              aria-pressed={filter === cat.id}
              onClick={() => setFilter(cat.id)}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      {activeProject ? (
        <div className="projects-workbench">
          <RollingTextList
            items={filteredProjects.map((project) => ({
              id: project.id,
              title: project.name,
              category: project.year,
              status: project.status,
              src: project.image,
              alt: project.imageAlt,
            }))}
            selectedId={activeProject.id}
            onSelect={(item) => onSelectProject(item.id)}
          />

          <AnimatePresence mode="wait">
            <motion.article
              key={activeProject.id}
              className="project-spotlight"
              aria-label={activeProject.name}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <div className="spotlight-hero">
                <div className="spotlight-media">
                  <img src={activeProject.image} alt={activeProject.imageAlt} decoding="async" />
                </div>

                <div className="spotlight-summary">
                  <div className="project-meta-row">
                    <h2 className="project-title" style={{ margin: 0 }}>{activeProject.name}</h2>
                    {(activeProject.repoUrl || activeProject.url) && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {activeProject.repoUrl && (
                          <a
                            className="btn btn-sm"
                            href={activeProject.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span>View on GitHub</span>
                            <ExternalLinkIcon size={14} />
                          </a>
                        )}
                        {activeProject.url && (
                          <a
                            className="btn btn-primary btn-sm"
                            href={activeProject.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <span>
                              {activeProject.url.includes('github.com')
                                ? 'View on GitHub'
                                : 'Visit live project'}
                            </span>
                            <ExternalLinkIcon size={14} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  <p className="project-subtitle">{activeProject.subtitle}</p>
                  <p className="project-desc">{activeProject.description}</p>

                  <div className="stack-list" style={{ marginTop: '16px' }}>
                    {activeProject.stack.map((tech) => (
                      <span key={tech} className="stack-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="spotlight-details">
                <div className="detail-col">
                  <div className="detail-block">
                    <h4>Challenge</h4>
                    <p>{activeProject.challenge}</p>
                  </div>
                  <div className="detail-block">
                    <h4>Solution</h4>
                    <p>{activeProject.solution}</p>
                  </div>
                  <div className="detail-block">
                    <h4>Outcome</h4>
                    <p>{activeProject.outcome}</p>
                  </div>
                </div>

                <div className="detail-col">
                  <div className="detail-block">
                    <h4>My Responsibilities</h4>
                    <ul>
                      {activeProject.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="detail-block">
                    <h4>Capabilities Shipped</h4>
                    <div className="stack-list">
                      {activeProject.features.map((feat) => (
                        <span key={feat} className="stack-tag">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      ) : (
        <div className="brief-panel" style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>
            No projects match the selected category.
          </p>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setFilter('all')}
          >
            Reset filter
          </button>
        </div>
      )}
    </section>
  )
}
