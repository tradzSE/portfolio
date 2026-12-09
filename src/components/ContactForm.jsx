import { useEffect, useState } from 'react'
import { ValidationError, useForm } from '@formspree/react'
import { profile } from '../data'

const cooldownMilliseconds = 60_000
const lastSubmissionKey = 'ranier-contact-last-submission'

export default function ContactForm({ compact = false, idPrefix = 'contact' }) {
  const [cooldownError, setCooldownError] = useState('')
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
    handleSubmit(event)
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

      {!compact && (
        <div className="fb-field">
          <label htmlFor={`${idPrefix}-opportunity`}>Regarding</label>
          <select id={`${idPrefix}-opportunity`} name="opportunity" defaultValue="Employment">
            <option>Employment</option>
            <option>Internship</option>
            <option>Freelance</option>
            <option>General inquiry</option>
          </select>
        </div>
      )}

      <div className="fb-field">
        <label htmlFor={`${idPrefix}-message`}>Message</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={compact ? 4 : 5}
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
