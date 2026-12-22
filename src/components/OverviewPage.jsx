import { Suspense, lazy, useEffect, useState } from 'react'
import { profile, projects } from '../data'

const Globe = lazy(() =>
  import('./ui/globe').then((mod) => ({ default: mod.Globe })),
)
import {
  BriefcaseIcon,
  ChevronRightIcon,
  DownloadIcon,
  GradCapIcon,
  MailIcon,
  RocketIcon,
  ShieldIcon,
} from './Icons'

const FLAGSHIP_IDS = ['servicesure', 'seed-track']

export default function OverviewPage({ onNavigate }) {
  const flagshipProjects = projects.filter((p) => FLAGSHIP_IDS.includes(p.id))
  const [isDesktop, setIsDesktop] = useState(
    () => !window.matchMedia('(max-width: 960px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)')
    const onChange = (e) => setIsDesktop(!e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <section className="page-section">
      <div className="overview-hero">
        <div className="overview-hero-grid">
          <div className="overview-hero-copy">
            <h1 className="hero-title">
              Software engineer building practical web products &amp; operational systems.
            </h1>
            <p className="hero-lead">
              I turn complex workflows into fast, maintainable software, from 3D multiplayer classrooms to agricultural inventory platforms, with a strong focus on web security.
            </p>

            <div className="hero-ctas">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('projects')}
              >
                <RocketIcon size={16} />
                <span>Explore Projects (6)</span>
              </button>
              <a
                className="btn"
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                <DownloadIcon size={16} />
                <span>Download Resume (PDF)</span>
              </a>
              <button
                type="button"
                className="btn"
                onClick={() => onNavigate('contact')}
              >
                <MailIcon size={16} />
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          {isDesktop && (
            <div className="overview-hero-visual">
              <Suspense fallback={null}>
                <Globe />
              </Suspense>
            </div>
          )}
        </div>
      </div>

      <div className="overview-block">
        <h2 className="section-title">Why hire Ranier</h2>
        <p className="section-desc" style={{ marginBottom: '20px' }}>
          Leadership, shipped engineering work, and role readiness at a glance.
        </p>

        <div className="pillars-ledger">
          <div className="pillar-cell">
            <div className="pillar-cell-head">
              <span className="pillar-cell-title">
                <span className="pillar-icon"><BriefcaseIcon size={17} /></span>
                <h3>Project Lead at SEED-TRACK</h3>
              </span>
              <span className="pillar-tag">Leadership</span>
            </div>
            <p>
              Owns requirements, sprint priorities, system architecture, and QA for the PhilRice Genebank inventory platform.
            </p>
            <div className="pillar-proof">PhilRice Genebank | React | Node | GraphQL | MySQL</div>
          </div>

          <div className="pillar-cell">
            <div className="pillar-cell-head">
              <span className="pillar-cell-title">
                <span className="pillar-icon"><RocketIcon size={17} /></span>
                <h3>6 Shipped &amp; Active Systems</h3>
              </span>
              <span className="pillar-tag">Delivery</span>
            </div>
            <p>
              End-to-end delivery across 3D multiplayer web apps, competitive tools, NFC profiles, and real-time document builders.
            </p>
            <div className="pillar-proof">ServiceSure | Draftix | TappyCard | Kwenta | Resuma</div>
          </div>

          <div className="pillar-cell">
            <div className="pillar-cell-head">
              <span className="pillar-cell-title">
                <span className="pillar-icon"><ShieldIcon size={17} /></span>
                <h3>Security-Minded Engineering</h3>
              </span>
              <span className="pillar-tag">Security</span>
            </div>
            <p>
              Builds with secure defaults, applying access control, input validation, and vulnerability testing from day one.
            </p>
            <div className="pillar-proof">OWASP | Burp Suite | Auth-bound RPCs | Supabase RLS</div>
          </div>

          <div className="pillar-cell">
            <div className="pillar-cell-head">
              <span className="pillar-cell-title">
                <span className="pillar-icon"><GradCapIcon size={17} /></span>
                <h3>Education &amp; Availability</h3>
              </span>
              <span className="pillar-tag">Readiness</span>
            </div>
            <p>
              {profile.education}. Ready to contribute immediately to engineering teams or product builds.
            </p>
            <div className="pillar-proof">Full-Time | Internship | Freelance | {profile.location}</div>
          </div>
        </div>
      </div>

      <div className="overview-block">
        <div className="overview-subhead">
          <div>
            <h2 className="section-title">Flagship Work</h2>
            <p className="section-desc">
              Jump straight into my two primary builds, or inspect all six on the Projects page.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onNavigate('projects')}
          >
            <span>All projects</span>
            <ChevronRightIcon size={15} />
          </button>
        </div>

        <div className="flagship-preview-grid">
          {flagshipProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              className="flagship-preview-card"
              onClick={() => onNavigate('projects', project.id)}
            >
              <div className="flagship-preview-media">
                <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
              </div>
              <div className="flagship-preview-body">
                <div className="flagship-preview-top">
                  <h3>{project.name}</h3>
                  <span className="flagship-status">{project.status}</span>
                </div>
                <p>{project.subtitle}</p>
                <div className="flagship-role">{project.role}</div>
                <div className="stack-list">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="stack-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
