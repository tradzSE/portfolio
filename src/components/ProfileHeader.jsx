import { profile, projects } from '../data'
import { DownloadIcon, MessageIcon, VerifiedIcon } from './Icons'
import FlashlightTextReveal from './ui/flashlight-text-reveal'

const tabs = [
  { id: 'posts', label: 'Posts', count: projects.length },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects', count: projects.length },
  { id: 'photos', label: 'Photos' },
  { id: 'contact', label: 'Contact' },
]

export default function ProfileHeader({ activeTab, onTabChange, onOpenMessenger }) {
  const liveCount = projects.filter((p) => p.status === 'Live').length

  return (
    <section className="fb-profile-header-wrap" aria-label="Profile header">
      <div className="fb-profile-container">
        <div className="fb-cover">
          <FlashlightTextReveal
            text={'SOFTWARE\nENGINEER'}
            textColor="#f8fafc"
            ghost={0.1}
            fontSize="clamp(2.2rem, 6vw, 4.75rem)"
            colors={['#0b1526', '#16325c', '#0866ff']}
            radius={0.42}
            height="100%"
          />
        </div>

        <div className="fb-identity-row">
          <div className="fb-identity-left">
            <div className="fb-avatar-wrap">
              <button
                type="button"
                className="fb-avatar-note"
                onClick={onOpenMessenger}
                title="Send a message"
              >
                <span className="fb-note-bubble">Open to full-time &amp; freelance roles</span>
                <span className="fb-note-dot-lg" aria-hidden="true" />
                <span className="fb-note-dot-sm" aria-hidden="true" />
              </button>
              <img className="fb-avatar" src={profile.avatar} alt={profile.name} />
              <span className="fb-avatar-status" title="Open to work" aria-label="Open to work" />
            </div>

            <div className="fb-identity-text">
              <div className="fb-name-row">
                <h1>{profile.name}</h1>
                <span className="fb-verified" title="Software Engineer">
                  <VerifiedIcon size={20} />
                </span>
              </div>
              <p className="fb-headline">{profile.role} · {profile.education}</p>
              <p className="fb-stats-line">
                {projects.length} projects ({liveCount} live) · {profile.location}
              </p>
            </div>
          </div>

          <div className="fb-identity-actions">
            <button type="button" className="fb-btn fb-btn-primary" onClick={onOpenMessenger}>
              <MessageIcon size={17} />
              <span>Message</span>
            </button>
            <a
              className="fb-btn fb-btn-secondary fb-btn-resume"
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              <DownloadIcon size={17} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <nav className="fb-profile-tabs-bar" aria-label="Profile sections">
          <div className="fb-profile-tabs" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`fb-profile-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => onTabChange(tab.id)}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && <span className="fb-tab-count">{tab.count}</span>}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </section>
  )
}
