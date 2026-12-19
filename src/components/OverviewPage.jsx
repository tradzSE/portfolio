import { profile, projects } from '../data'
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

  return (
    <section className="page-section">
      <div className="overview-hero">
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

      <div className="overview-block">
        <h2 className="section-title">Why hire Ranier</h2>
        <p className="section-desc" style={{ marginBottom: '20px' }}>
          A quick summary of leadership, shipped engineering work, and role readiness.
        </p>

        <div className="pillars-grid">
          <div className="pillar-card">
            <span className="pillar-icon"><BriefcaseIcon size={18} /></span>
            <h3>Project Lead at SEED-TRACK</h3>
            <p>
              Leading requirements, sprint priorities, system architecture, and QA for the PhilRice Genebank inventory platform.
            </p>
          </div>

          <div className="pillar-card">
            <span className="pillar-icon"><RocketIcon size={18} /></span>
            <h3>6 Shipped &amp; Active Systems</h3>
            <p>
              Full-stack delivery across React, Next.js, TypeScript, Three.js, Node.js, GraphQL, MySQL, and Supabase.
            </p>
          </div>

          <div className="pillar-card">
            <span className="pillar-icon"><ShieldIcon size={18} /></span>
            <h3>Security-Minded Engineering</h3>
            <p>
              Applies OWASP fundamentals, Burp Suite testing, auth-bound RPCs, and Row-Level Security (RLS) in production builds.
            </p>
          </div>

          <div className="pillar-card">
            <span className="pillar-icon"><GradCapIcon size={18} /></span>
            <h3>Education &amp; Availability</h3>
            <p>
              {profile.education}. Open to full-time, internship, and freelance software engineering roles.
            </p>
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
              <div className="flagship-preview-top">
                <span className="project-role">{project.role}</span>
                <span className="status-text">{project.status}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.subtitle}</p>
              <div className="stack-list">
                {project.stack.slice(0, 4).map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
