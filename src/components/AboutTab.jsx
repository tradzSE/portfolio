import { useState } from 'react'
import { profile, skillGroups } from '../data'
import { BriefcaseIcon, ClockIcon, DownloadIcon, GradCapIcon, LinkIcon, PinIcon, ShieldIcon } from './Icons'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'Work & Education' },
  { id: 'skills', label: 'Skills & Stack' },
  { id: 'links', label: 'Contact & Links' },
]

export default function AboutTab({ onOpenMessenger }) {
  const [section, setSection] = useState('overview')

  return (
    <section className="fb-card fb-about-grid" aria-label="About Ranier Teraldico">
      <div className="fb-about-sidebar">
        <h2>About</h2>
        {sections.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`fb-about-nav-btn ${section === item.id ? 'is-active' : ''}`}
            onClick={() => setSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="fb-about-content">
        {section === 'overview' && (
          <div>
            <h3>Overview</h3>
            {profile.aboutParagraphs.map((para) => (
              <p key={para} style={{ margin: '0 0 14px', fontSize: '15px', lineHeight: 1.55 }}>
                {para}
              </p>
            ))}
            <ul className="fb-intro-list" style={{ marginTop: '18px' }}>
              <li className="fb-intro-item">
                <BriefcaseIcon size={18} />
                <span>{profile.currentWork}</span>
              </li>
              <li className="fb-intro-item">
                <GradCapIcon size={18} />
                <span>{profile.education}</span>
              </li>
              <li className="fb-intro-item">
                <PinIcon size={18} />
                <span>{profile.location}</span>
              </li>
              <li className="fb-intro-item">
                <ClockIcon size={18} />
                <span>{profile.availability}</span>
              </li>
              <li className="fb-intro-item">
                <ShieldIcon size={18} />
                <span>{profile.interest}</span>
              </li>
            </ul>
          </div>
        )}

        {section === 'work' && (
          <div>
            <h3>Work &amp; Education</h3>
            <ul className="fb-intro-list">
              <li className="fb-intro-item">
                <BriefcaseIcon size={18} />
                <div>
                  <strong>Project Lead / Software Engineer: SEED-TRACK</strong>
                  <div style={{ color: 'var(--fb-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
                    PhilRice Genebank · 2026 - Present
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '14.5px' }}>
                    Leading requirements gathering, architecture, sprint priorities, team coordination, and implementation of a centralized seed inventory and traceability platform.
                  </p>
                </div>
              </li>
              <li className="fb-intro-item" style={{ marginTop: '8px' }}>
                <BriefcaseIcon size={18} />
                <div>
                  <strong>Independent Product Builder</strong>
                  <div style={{ color: 'var(--fb-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
                    Draftix.tech, Kwenta, Resuma, TappyCard · 2026
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '14.5px' }}>
                    Designed, built, and deployed full-stack web applications using React, Next.js, TypeScript, Node.js, GraphQL, and Supabase.
                  </p>
                </div>
              </li>
              <li className="fb-intro-item" style={{ marginTop: '8px' }}>
                <GradCapIcon size={18} />
                <div>
                  <strong>Central Luzon State University</strong>
                  <div style={{ color: 'var(--fb-text-secondary)', fontSize: '14px', marginTop: '2px' }}>
                    Nueva Ecija, Philippines
                  </div>
                </div>
              </li>
            </ul>
          </div>
        )}

        {section === 'skills' && (
          <div>
            <h3>Skills &amp; Technical Stack</h3>
            {skillGroups.map((group) => (
              <div className="fb-skill-group" key={group.id}>
                <h4>{group.label}</h4>
                <div className="fb-pill-list">
                  {group.items.map((item) => (
                    <span className="fb-pill" key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {section === 'links' && (
          <div>
            <h3>Contact &amp; Links</h3>
            <ul className="fb-intro-list">
              <li className="fb-intro-item">
                <LinkIcon size={18} />
                <span>Email: <a href={`mailto:${profile.email}`}>{profile.email}</a></span>
              </li>
              <li className="fb-intro-item">
                <LinkIcon size={18} />
                <span>GitHub: <a href={profile.github} target="_blank" rel="noreferrer">{profile.githubLabel}</a></span>
              </li>
              <li className="fb-intro-item">
                <LinkIcon size={18} />
                <span>LinkedIn: <a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedinLabel}</a></span>
              </li>
              <li className="fb-intro-item">
                <LinkIcon size={18} />
                <span>Website: <a href={profile.website} target="_blank" rel="noreferrer">{profile.websiteLabel}</a></span>
              </li>
            </ul>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexWrap: 'wrap' }}>
              <button type="button" className="fb-btn fb-btn-primary" onClick={onOpenMessenger}>
                Send a message
              </button>
              <a className="fb-btn fb-btn-secondary" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <DownloadIcon size={16} />
                <span>Open Resume PDF</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
