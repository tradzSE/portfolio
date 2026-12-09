import { photos, profile, skillGroups } from '../data'
import {
  BriefcaseIcon,
  ClockIcon,
  DownloadIcon,
  GradCapIcon,
  LinkIcon,
  PinIcon,
  ShieldIcon,
} from './Icons'

const featuredSkills = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'GraphQL',
  'PostgreSQL',
  'Supabase',
  'MySQL',
  'Vercel',
  'Burp Suite',
  'Wireshark',
  'OWASP',
]

export default function ProfileSidebar({ onSeeAllSkills, onSeeAllPhotos, onSelectPhoto, onSelectSkill }) {
  return (
    <aside className="fb-left-col" aria-label="Profile intro, photos, and skills">
      <section className="fb-card">
        <div className="fb-card-header">
          <h2 className="fb-card-title">Intro</h2>
        </div>

        <p className="fb-intro-bio">{profile.headline}</p>

        <ul className="fb-intro-list">
          <li className="fb-intro-item">
            <BriefcaseIcon size={18} />
            <span>{profile.currentWork}</span>
          </li>
          <li className="fb-intro-item">
            <GradCapIcon size={18} />
            <span>Studied at <strong>{profile.education}</strong></span>
          </li>
          <li className="fb-intro-item">
            <PinIcon size={18} />
            <span>Lives in <strong>{profile.location}</strong></span>
          </li>
          <li className="fb-intro-item">
            <ClockIcon size={18} />
            <span>{profile.availability}</span>
          </li>
          <li className="fb-intro-item">
            <ShieldIcon size={18} />
            <span>{profile.interest}</span>
          </li>
          <li className="fb-intro-item">
            <LinkIcon size={18} />
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.githubLabel}
            </a>
          </li>
          <li className="fb-intro-item">
            <LinkIcon size={18} />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              {profile.linkedinLabel}
            </a>
          </li>
        </ul>

        <a
          className="fb-btn fb-btn-secondary fb-intro-cta"
          href={profile.resumeUrl}
          target="_blank"
          rel="noreferrer"
        >
          <DownloadIcon size={16} />
          <span>Download Resume (PDF)</span>
        </a>
      </section>

      <section className="fb-card">
        <div className="fb-card-header">
          <h2 className="fb-card-title">Photos</h2>
          <button type="button" className="fb-card-link" onClick={onSeeAllPhotos}>
            See all photos
          </button>
        </div>

        <div className="fb-photos-grid">
          {photos.slice(0, 6).map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="fb-photo-tile"
              onClick={() => onSelectPhoto(index)}
              title={photo.label}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      <section className="fb-card">
        <div className="fb-card-header">
          <h2 className="fb-card-title">Tech Stack</h2>
          <button type="button" className="fb-card-link" onClick={onSeeAllSkills}>
            See all ({skillGroups.reduce((acc, g) => acc + g.items.length, 0)})
          </button>
        </div>

        <div className="fb-skills-tiles">
          {featuredSkills.map((skill) => (
            <button
              key={skill}
              type="button"
              className="fb-skill-tile"
              onClick={() => onSelectSkill(skill)}
              title={`Filter projects using ${skill}`}
            >
              {skill}
            </button>
          ))}
        </div>
      </section>
    </aside>
  )
}
