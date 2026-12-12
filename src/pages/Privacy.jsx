import { site } from '../data/site.js'

const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>

export default function Privacy() {
  return (
    <section className="pagehead legal">
      <div className="in">
        <div className="prose">
          <h1>Privacy policy</h1>
          <p className="post-byline">Last updated: 9 December 2026</p>

          <p>
            Go Surf Girl respects your privacy. This policy explains what personal information we collect, why we collect it and
            how we look after it.
          </p>

          <h2>Who we are</h2>
          <p>
            Go Surf Girl is a surf coaching business run by Ananda Veras. You can contact us at <Email />.
          </p>

          <h2>What we collect</h2>
          <p>
            When you send an enquiry, book a session or contact us, we may collect your name, email address, phone number, and the
            details you choose to share with us, such as your surf level, your goals and anything that helps us coach you safely
            (for example, any worries you have in the water).
          </p>

          <h2>Photos and videos</h2>
          <p>
            Video analysis is part of our coaching, so we may film or photograph you during sessions. We share this footage with
            you to help you improve. We will only use photos or videos of you on our website or social media if you give us
            permission first.
          </p>

          <h2>Why we collect it</h2>
          <p>
            We use your information to reply to your enquiry, arrange and run your sessions or trips, send you information you
            have asked for, and keep you safe in the water. We do not sell your information, and we do not share it with anyone
            for their own marketing.
          </p>

          <h2>Who we share it with</h2>
          <p>
            We only share your information when we need to: for example, with a Go Surf Girl coach who is coaching you, or with
            trusted services we use to run the business, such as our email, website and booking providers. We may also share
            information if the law requires it.
          </p>

          <h2>How we look after it</h2>
          <p>
            We keep your information secure and only keep it for as long as we need it to provide our services, or as the law
            requires.
          </p>

          <h2>Your choices</h2>
          <p>
            You can ask to see the information we hold about you, ask us to correct it, or ask us to delete it, by emailing{' '}
            <Email />. If you have a concern about how we have handled your information, please contact us and we will do our best
            to help.
          </p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy from time to time. The latest version will always be on this page.</p>
        </div>
      </div>
    </section>
  )
}
