import { useState } from 'react'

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

  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    if (!data.name.trim() || !EMAIL_RE.test(data.email.trim())) {
      setNote('Please add your name and a valid email address.')
      return
    }
    // TODO: send `data` to a form backend (e.g. Formspree, Resend, or a serverless function).
    setNote('This is a draft site, so the form is not connected yet. On the live site this will send your enquiry to Go Surf Girl.')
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
        <button className="btn" type="submit">
          Send enquiry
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
