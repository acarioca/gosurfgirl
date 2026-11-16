import ContactForm from '../components/ContactForm.jsx'
import { SectionHead } from '../components/Blocks.jsx'

export default function Contact() {
  return (
    <section className="band ocean contact-bg" id="contact">
      <div className="in">
        <SectionHead eyebrow="Get in touch" title="Ready to ride waves with confidence?">
          <p className="lede">
            Tell us a little about yourself and what you&rsquo;re looking for, and Ananda will get back to you personally.
          </p>
        </SectionHead>
        <ContactForm />
      </div>
    </section>
  )
}
