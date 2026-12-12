import { useState } from 'react'
import { site } from '../data/site'

const interests = [
  'Private surf coaching',
  'Mum and daughter surf coaching',
  'Private surf trip',
  'Online private coaching',
  'Surf travel planning',
  'Surf trip interest list',
  'Online support (video consultation)',
  'From Fear to Confidence session',
  'Gift voucher',
  'Shop and products',
  'Something else',
]

const levels = ['Never surfed', 'Beginner', 'Intermediate', 'Advanced']

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/

export default function ContactForm({ interest }) {
  // A link like #contact?interest=Online%20private%20coaching pre-selects that option.
  const preselected = interests.includes(interest) ? interest : undefined
  const [note, setNote] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data._honey) return // spam bot filled the hidden field
    if (!data.name.trim() || !EMAIL_RE.test(data.email.trim())) {
      setNote('Please add your name and a valid email address.')
      return
    }
    setStatus('sending')
    setNote('Sending…')
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New enquiry: ${data.interest} (${data.name.trim()})`,
          _template: 'table',
          _captcha: 'false',
          name: data.name.trim(),
          email: data.email.trim(),
          interest: data.interest,
          level: data.level,
          where: data.where,
          message: data.message,
        }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === false || json.success === 'false') throw new Error(json.message || res.status)
      form.reset()
      setStatus('sent')
      setNote("Thanks! Your enquiry is on its way. We'll be in touch soon.")
    } catch {
      setStatus('idle')
      setNote(`Sorry, something went wrong. Please try again or email us at ${site.email}.`)
    }
  }

  return (
    <form id="enquiry" noValidate onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="f-name">Name</label>
        <input id="f-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="f-interest">I&rsquo;m interested in</label>
        <select id="f-interest" name="interest" defaultValue={preselected}>
          {interests.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-level">My surfing level</label>
        <select id="f-level" name="level">
          {levels.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="field wide">
        <label htmlFor="f-where">Where do you surf, or want to surf?</label>
        <input id="f-where" name="where" autoComplete="address-level2" />
      </div>
      <div className="field wide">
        <label htmlFor="f-msg">Message</label>
        <textarea id="f-msg" name="message" />
      </div>
      <div className="field wide">
        <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
        <button className="btn" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send enquiry'}
        </button>
      </div>
      <p className="formnote" aria-live="polite">
        {note}
      </p>
      <p className="formlegal">
        By sending this form you agree to our <a href="/privacy">Privacy policy</a>.
      </p>
    </form>
  )
}
