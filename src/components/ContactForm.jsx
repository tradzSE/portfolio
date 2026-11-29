import { useEffect, useState } from 'react'
import { ValidationError, useForm } from '@formspree/react'
import { profile } from '../data'
import { SendIcon } from './Icons'

const cooldownMilliseconds = 60_000
const lastSubmissionKey = 'ranier-contact-last-submission'

const quickReplies = [
  { label: 'Full-time role', text: "Hi Ranier, we're hiring for a software engineer role and would love to connect." },
  { label: 'Freelance project', text: 'Hi Ranier, I have a web project and would like to discuss working together.' },
  { label: 'Ask about SEED-TRACK', text: 'Hi Ranier, I saw SEED-TRACK on your portfolio and wanted to ask about it.' },
]

export default function ContactForm({ compact = false, idPrefix = 'contact' }) {
  const [cooldownError, setCooldownError] = useState('')
  const [messageText, setMessageText] = useState('')
  const [sentPreview, setSentPreview] = useState('')
  const [state, handleSubmit, reset] = useForm('myezvppa')

  useEffect(() => {
    if (state.succeeded) {
      localStorage.setItem(lastSubmissionKey, String(Date.now()))
    }
  }, [state.succeeded])

  const submit = (event) => {
    const lastSubmission = Number(localStorage.getItem(lastSubmissionKey) || 0)
    const remaining = cooldownMilliseconds - (Date.now() - lastSubmission)
    if (remaining > 0) {
      event.preventDefault()
      setCooldownError(`Please wait ${Math.ceil(remaining / 1000)} seconds before sending another message.`)
      return
    }
    setCooldownError('')
    setSentPreview(messageText)
    handleSubmit(event)
  }

  if (compact) {
    return (
      <form className="fb-msg-chat" onSubmit={submit}>
        <input type="hidden" name="_subject" value="New portfolio message (Messenger)" />
        <div className="fb-contact-trap" aria-hidden="true">
          <label htmlFor={`${idPrefix}-company-site`}>Leave this field empty</label>
          <input id={`${idPrefix}-company-site`} name="_gotcha" tabIndex="-1" autoComplete="off" />
        </div>

        <div className="fb-msg-thread">
          <div className="fb-msg-intro">
            <img className="fb-msg-intro-avatar" src={profile.avatar} alt="" />
            <strong>{profile.name}</strong>
            <span>{profile.role} · {profile.location}</span>
          </div>

          <div className="fb-msg-row is-incoming">
            <img className="fb-msg-mini-avatar" src={profile.avatar} alt="" />
            <div className="fb-msg-bubble is-incoming">
              Hey! Thanks for checking out my portfolio. Feel free to send a message here.
            </div>
          </div>

          {!state.succeeded && (
            <div className="fb-msg-quick-replies" role="group" aria-label="Quick replies">
              {quickReplies.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="fb-msg-chip"
                  onClick={() => setMessageText(item.text)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {state.succeeded && (
            <>
              {sentPreview && (
                <div className="fb-msg-row is-outgoing">
                  <div className="fb-msg-bubble is-outgoing">{sentPreview}</div>
                </div>
              )}
              <div className="fb-msg-delivered" role="status">
                <span>Delivered to {profile.name}</span>
                <button
                  type="button"
                  className="fb-card-link"
                  style={{ padding: '2px 6px', fontSize: '12px' }}
                  onClick={() => {
                    setMessageText('')
                    setSentPreview('')
                    reset()
                  }}
                >
                  Send another
                </button>
              </div>
            </>
          )}
        </div>

        {!state.succeeded && (
          <div className="fb-msg-composer-wrap">
            <div className="fb-msg-sender-row">
              <input
                id={`${idPrefix}-name`}
                name="name"
                placeholder="Your name"
                autoComplete="name"
                aria-label="Your name"
                required
              />
              <input
                id={`${idPrefix}-email`}
                name="email"
                type="email"
                placeholder="Your email"
                autoComplete="email"
                aria-label="Your email"
                required
              />
            </div>

            <ValidationError className="fb-field-error" prefix="Name" field="name" errors={state.errors} />
            <ValidationError className="fb-field-error" prefix="Email" field="email" errors={state.errors} />
            <ValidationError className="fb-field-error" prefix="Message" field="message" errors={state.errors} />
            <ValidationError className="fb-form-error" errors={state.errors} />
            {cooldownError && <p className="fb-form-error" role="alert">{cooldownError}</p>}

            <div className="fb-msg-input-bar">
              <input
                id={`${idPrefix}-message`}
                name="message"
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Aa"
                aria-label="Message"
                required
              />
              <button
                type="submit"
                className="fb-msg-send-btn"
                aria-label="Send message"
                disabled={state.submitting}
              >
                <SendIcon size={18} />
              </button>
            </div>
          </div>
        )}
      </form>
    )
  }

  if (state.succeeded) {
    return (
      <div role="status" style={{ padding: '12px 0' }}>
        <h3 style={{ margin: '0 0 6px', fontSize: '18px' }}>Message sent</h3>
        <p style={{ margin: '0 0 14px', color: 'var(--fb-text-secondary)', fontSize: '14.5px' }}>
          Thanks for reaching out. Your message was delivered to {profile.name}.
        </p>
        <button type="button" className="fb-btn fb-btn-secondary" onClick={reset}>
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form className="fb-form" onSubmit={submit}>
      <input type="hidden" name="_subject" value="New portfolio contact" />
      <div className="fb-contact-trap" aria-hidden="true">
        <label htmlFor={`${idPrefix}-company-site`}>Leave this field empty</label>
        <input id={`${idPrefix}-company-site`} name="_gotcha" tabIndex="-1" autoComplete="off" />
      </div>

      <div className="fb-field">
        <label htmlFor={`${idPrefix}-name`}>Your name</label>
        <input id={`${idPrefix}-name`} name="name" autoComplete="name" required />
        <ValidationError className="fb-field-error" prefix="Name" field="name" errors={state.errors} />
      </div>

      <div className="fb-field">
        <label htmlFor={`${idPrefix}-email`}>Your email</label>
        <input id={`${idPrefix}-email`} name="email" type="email" autoComplete="email" required />
        <ValidationError className="fb-field-error" prefix="Email" field="email" errors={state.errors} />
      </div>

      <div className="fb-field">
        <label htmlFor={`${idPrefix}-opportunity`}>Regarding</label>
        <select id={`${idPrefix}-opportunity`} name="opportunity" defaultValue="Employment">
          <option>Employment</option>
          <option>Internship</option>
          <option>Freelance</option>
          <option>General inquiry</option>
        </select>
      </div>

      <div className="fb-field">
        <label htmlFor={`${idPrefix}-message`}>Message</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={5}
          placeholder={`Write a message to ${profile.name}...`}
          required
        />
        <ValidationError className="fb-field-error" prefix="Message" field="message" errors={state.errors} />
      </div>

      <ValidationError className="fb-form-error" errors={state.errors} />
      {cooldownError && <p className="fb-form-error" role="alert">{cooldownError}</p>}

      <button type="submit" className="fb-btn fb-btn-primary" disabled={state.submitting}>
        {state.submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
