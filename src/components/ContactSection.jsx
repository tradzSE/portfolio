import { useState } from 'react'
import { profile } from '../data'
import ContactForm from './ContactForm'
import { CheckIcon, CopyIcon, DownloadIcon, GitHubIcon, LinkedInIcon } from './Icons'

export default function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="page-section">
      <div className="contact-grid">
        <div>
          <h1 className="section-title">About &amp; Contact</h1>
          <div className="about-copy" style={{ marginTop: '14px' }}>
            {profile.aboutParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="contact-meta-card">
            <div className="email-row">
              <span className="email-address">{profile.email}</span>
              <button type="button" className="btn btn-sm" onClick={copyEmail}>
                {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                <span>{copied ? 'Copied' : 'Copy email'}</span>
              </button>
            </div>

            <div className="pillar-proof" style={{ paddingTop: '10px' }}>
              {profile.availability} | {profile.location}
            </div>

            <div className="hero-links" style={{ paddingTop: '4px' }}>
              <a className="text-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                <DownloadIcon size={15} />
                <span>Resume PDF</span>
              </a>
              <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={15} />
                <span>GitHub</span>
              </a>
              <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700 }}>
            Send a message
          </h2>
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
