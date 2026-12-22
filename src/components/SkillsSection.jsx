import { useMemo, useState } from 'react'
import { projects, skillGroups } from '../data'
import { SearchIcon } from './Icons'

export default function SkillsSection() {
  const [query, setQuery] = useState('')
  const [onlyProven, setOnlyProven] = useState(false)

  const skillCounts = useMemo(() => {
    const counts = {}
    for (const group of skillGroups) {
      for (const item of group.items) {
        const needle = item.toLowerCase()
        const matchCount = projects.filter((project) => {
          const inStack = project.stack.some(
            (s) => s.toLowerCase().includes(needle) || needle.includes(s.toLowerCase())
          )
          const inText =
            project.description.toLowerCase().includes(needle) ||
            project.responsibilities.some((r) => r.toLowerCase().includes(needle))
          return inStack || inText
        }).length
        if (matchCount > 0) counts[item] = matchCount
      }
    }
    return counts
  }, [])

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return skillGroups
      .map((group) => {
        const items = group.items.filter((item) => {
          if (onlyProven && !skillCounts[item]) return false
          if (q && !item.toLowerCase().includes(q) && !group.label.toLowerCase().includes(q)) {
            return false
          }
          return true
        })
        return { ...group, items }
      })
      .filter((group) => group.items.length > 0)
  }, [query, onlyProven, skillCounts])

  return (
    <section className="page-section">
      <div className="section-header">
        <div>
          <h1 className="section-title">Technical Skills</h1>
          <p className="section-desc">
            Nine core capability areas. Technologies used in documented projects display their project count.
          </p>
        </div>

        <div className="skills-controls">
          <label className="skill-search">
            <SearchIcon size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills..."
              aria-label="Filter skills"
            />
          </label>
          <button
            type="button"
            className={`filter-pill ${onlyProven ? 'is-active' : ''}`}
            aria-pressed={onlyProven}
            onClick={() => setOnlyProven((prev) => !prev)}
          >
            Used in Projects
          </button>
        </div>
      </div>

      {filteredGroups.length > 0 ? (
        <div className="skills-ledger">
          {filteredGroups.map((group) => (
            <div key={group.id} className="skill-row">
              <div className="skill-row-label">
                <h2>{group.label}</h2>
                <span className="skill-row-count">{group.items.length}</span>
              </div>

              <div className="skill-pills">
                {group.items.map((item) => {
                  const count = skillCounts[item]
                  return (
                    <span
                      key={item}
                      className={`skill-pill ${count ? 'is-proven' : ''}`}
                    >
                      <span>{item}</span>
                      {count ? <span className="skill-count">{count}</span> : null}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="brief-panel" style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', color: 'var(--ink-secondary)' }}>
            No skills match "{query}".
          </p>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => {
              setQuery('')
              setOnlyProven(false)
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </section>
  )
}
