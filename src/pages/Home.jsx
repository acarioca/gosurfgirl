import Waves from '../components/Waves.jsx'
import HeroMedia from '../components/HeroMedia.jsx'
import VoucherCard from '../components/VoucherCard.jsx'
import { SectionHead } from '../components/Blocks.jsx'
import { features, shopHref, site, vouchersHref } from '../data/site.js'
import { trips } from '../data/trips.js'

const offers = [
  {
    tone: 'o-blue wide',
    tag: 'In person · on a trip · online',
    title: 'Private surf coaching',
    href: '#coaching',
    img: ['/images/lesson-lagoon.jpg', 'Ananda coaching a student lying on surfboards in a turquoise lagoon'],
    text: "One-on-one coaching tailored to you, whether you're catching your first waves or refining your technique. Train with us in person, on your surf trip or online, with video analysis so you can see your progress.",
  },
  {
    tone: 'o-blue-deep',
    tag: "Wherever you're headed",
    title: 'Private surf trips',
    href: '#trips',
    text: 'Your trip, your coaches. Our team travels with you and your group, offering private coaching tailored to each person, for as many days as you need.',
  },
  {
    tone: 'o-plain',
    tag: 'Australia and worldwide',
    title: 'Hosted surf clinics',
    href: '#trips',
    text: 'Fully supported surf clinics for girls of all ages, at handpicked locations for the best waves around the globe.',
  },
  {
    tone: 'o-plain',
    tag: 'In person',
    title: 'Mum and daughter surf coaching',
    href: '#coaching',
    text: (
      <>
        Learn to surf together. A special time to bond in the water, paddling out side by side, making memories and discovering
        a passion you can share for life. <em>Dads are welcome too.</em>
      </>
    ),
  },
  {
    tone: 'o-blue-pale',
    tag: 'Online, anywhere in the world',
    title: 'Online support',
    href: '#online',
    text: (
      <>
        Video consultations with a Go Surf Girl coach: equipment reviews, feedback on clips of your surfing, and our{' '}
        <em>From Fear to Confidence</em> sessions to help you overcome your worries and surf with joy and ease.
      </>
    ),
  },
  {
    hidden: !features.shop, // shown again when the Shop switch in site.js is turned on
    tone: 'o-plain full',
    tag: 'Shop',
    title: 'Coach-approved surf gear',
    href: shopHref,
    img: ['/images/merch.svg', 'Illustration of Go Surf Girl merchandise: a T-shirt, cap and tote bag with the logo'],
    text: 'The surf products we use and trust: surf kits, our essential favourites and Go Surf Girl merch.',
  },
]

const instagramTiles = [
  ['/images/paddle-smile.jpg', 'Paddling out and smiling at the camera'],
  ['/images/surf-golden.jpg', 'A powerful turn at golden hour'],
  ['/images/thumbs-up.jpg', 'A smiling surfer lying on her board giving two thumbs up'],
  ['/images/watching-wave.jpg', 'Two surfers with boards watching a perfect wave'],
  ['/images/surf-blue.jpg', 'Riding a clear blue wave'],
  ['/images/why.jpg', 'Sitting on a surfboard over a clear coral reef, arms raised and smiling'],
]

const testimonials = [
  {
    quote:
      'If you want to improve your surfing at any level (advanced beginner here), you should book in with Ananda. Surf and ocean skills, and video analysis included (so helpful). She is so encouraging; she spotted where I went wrong and cheered for the wins. Really fun morning! 🌊🌊🌊',
    who: 'Jo, Peregian Beach',
  },
  {
    quote:
      'Ananda’s coaching helped me so much! She is attuned, attentive and super encouraging. Feedback from video footage of each lesson was really great, and I felt safe and motivated to keep pushing myself to places I wouldn’t have gone on my own. Thanks so much, Ananda!!',
    who: 'Robyn, Sunrise Beach',
  },
  {
    quote:
      'I had fears around being dumped in the surf, and Ananda really took care to make sure I felt safe and comfortable in the water, just playing on the board before trying to pop up. She adapts her teaching style to suit your needs and never makes it only about riding the wave. It’s about enjoying the entire experience, from applying sunscreen to shrieking with delight when you do pop up!',
    who: 'Amanda, Peregian Beach',
  },
  {
    quote:
      'Ananda is a highly experienced surf coach who has worked for several years as a surf instructor at resorts and on yachts in the Maldives. She is patient, supportive and observant when discussing our surfing style captured on film. I highly recommend her as a surf instructor.',
    who: 'Christine, Verrierdale',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export default function Home() {
  return (
    <>
      <section className="hero2" id="home">
        <HeroMedia />
        <div className="in hero2-grid">
          <div className="hero2-copy">
            <h1 className="hero2-title">
              <span className="line">Ride waves</span>{' '}
              <span className="line">
                with{' '}
                <span className="accent">
                  confidence
                  <svg className="swash" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 13 C 60 5, 120 3, 170 9 S 255 17, 296 7" pathLength="1" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
                <span className="dot">.</span>
              </span>
            </h1>
            <p className="lede">
              Specialist coaching in Australia and at the best surf destinations in the world. Every level, from your first wave
              to high performance.
            </p>
            <div className="cta">
              <a className="btn sun" href="#contact">Book a session</a>
              <a className="btn line" href="#trips">See surf trips</a>
            </div>
          </div>
        </div>
        <Waves className="hero2-waves" colors={['rgba(201, 218, 221, 0.35)', 'rgba(114, 155, 165, 0.6)', 'var(--sand)']} />
      </section>

      <section className="band why" id="welcome">
        <div className="in split">
          <div className="why-photo" data-reveal>
            <div className="arch">
              <img src="/images/bottom-turn.jpg" alt="Ananda Veras carving a bottom turn under a big blue wave" loading="lazy" />
            </div>
          </div>
          <div className="stack" data-reveal>
            <p className="eyebrow">Why Go Surf Girl</p>
            <h2>Coaches who understand how women learn in the ocean</h2>
            <p className="lede">
              Great surf coaching is more than telling us what to do. We need to feel safe, understood and supported, so we can
              relax and actually learn.
            </p>
            <p>
              After almost 20 years of coaching, Ananda Veras built Go Surf Girl around that idea. Every session starts with how
              you feel in the water, then builds skill, confidence and joy from there. Girls of all ages and every level are
              welcome. If you want to surf, you belong here.
            </p>
            <dl className="stats">
              <div>
                <dt>20</dt>
                <dd>years (almost!) of coaching</dd>
              </div>
              <div>
                <dt>{trips.length}</dt>
                <dd>hosted surf trips in 2027</dd>
              </div>
              <div>
                <dt>All</dt>
                <dd>ages and levels welcome</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="band offers-band" id="offers">
        <div className="in">
          <div data-reveal>
            <SectionHead eyebrow="What we offer" title="Private coaching, surf trips and online support">
              <p className="lede">
                Learn one-on-one with our coaches, bring them with you on a private surf trip, join one of our hosted surf
                clinics, or get support online, wherever you are.
              </p>
            </SectionHead>
          </div>
          <div className="bento">
            {offers.filter((o) => !o.hidden).map((o) => (
              <a className={`ocard ${o.tone}`} href={o.href} key={o.title} data-reveal>
                <div className="ocard-body">
                  <p className="tag">{o.tag}</p>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
                {o.img && (
                  <div className="ocard-img">
                    <img src={o.img[0]} alt={o.img[1]} loading="lazy" />
                  </div>
                )}
                <span className="go">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="quote2" aria-label="Our belief">
        <div className="in">
          <div className="quote2-card" data-reveal>
            <blockquote>
              Let the <span className="hand">girl</span> in you have fun with the waves.
            </blockquote>
            <p>Go Surf Girl</p>
          </div>
        </div>
      </section>

      <section className="band reviews" id="reviews">
        <div className="in">
          <div data-reveal>
            <SectionHead eyebrow="Kind words" title="What our surfers say" />
          </div>
          <div className="postcards">
            {testimonials.map((t, i) => (
              <figure className="postcard" key={i} data-reveal>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>&mdash; {t.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band gift2" aria-label="Gift vouchers">
        <div className="in gift2-grid">
          <div className="stack" data-reveal>
            <p className="eyebrow">Gift vouchers</p>
            <h2>Give the gift of surfing</h2>
            <p className="lede">
              Know a girl of any age who dreams of riding waves? Give her a session with a coach who understands.
            </p>
            <div>
              <a className="btn" href={vouchersHref}>See gift vouchers</a>
            </div>
          </div>
          <div data-reveal>
            <VoucherCard />
          </div>
        </div>
      </section>

      <section className="band" id="instagram">
        <div className="in">
          <div className="ig-head" data-reveal>
            <SectionHead eyebrow={site.instagramHandle} title="Follow the journey" />
            <a className="btn line" href={site.instagram} target="_blank" rel="noopener">
              Follow on Instagram
            </a>
          </div>
          <div className="igrid2">
            {instagramTiles.map(([src, alt]) => (
              <a href={site.instagram} target="_blank" rel="noopener" key={src}>
                <img src={src} alt={alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
