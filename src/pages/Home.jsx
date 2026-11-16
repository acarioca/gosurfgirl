import Logo from '../components/Logo.jsx'
import { Offer, SectionHead } from '../components/Blocks.jsx'
import { site } from '../data/site.js'

const instagramTiles = [
  ['/images/paddle-smile.jpg', 'Paddling out and smiling at the camera'],
  ['/images/surf-golden.jpg', 'A powerful turn at golden hour'],
  ['/images/big-wave-turn.jpg', 'A bottom turn on a large, clean wave'],
  ['/images/watching-wave.jpg', 'Two surfers with boards watching a perfect wave'],
  ['/images/surf-blue.jpg', 'Riding a clear blue wave'],
  ['/images/why.jpg', 'Sitting on a surfboard over a clear coral reef, arms raised and smiling'],
]

// TODO: replace with real client testimonials (with permission).
const testimonials = [
  { quote: '[Client testimonial, added with permission]', who: '[First name · level or where they surfed]' },
  { quote: '[Client testimonial, added with permission]', who: '[First name · level or where they surfed]' },
  { quote: '[Client testimonial, added with permission]', who: '[First name · level or where they surfed]' },
]

export default function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="in">
          <Logo strokeWidth={1.6} label="Sun rising over the ocean" />
          <p className="name">GO SURF GIRL</p>
          <h1>Ride waves with confidence</h1>
          <p className="lede">
            Specialist surf coaching for girls of all ages, in Australia and at the best surf destinations in the world. Every
            level, from your first wave to high performance.
          </p>
          <div className="cta">
            <a className="btn" href="#contact">Book a session</a>
            <a className="btn line" href="#trips">See surf trips</a>
          </div>
        </div>
      </section>

      <section className="mosaic" aria-label="Go Surf Girl in the water">
        <div className="in mosaic-grid">
          <div className="tile big has-img">
            <img src="/images/barrel.jpg" alt="A surfer riding a powerful barrelling wave under a stormy sky" />
          </div>
          <div className="tile has-img">
            <img src="/images/ava-wave.jpg" alt="Ava riding a small wave on her surfboard in front of a palm-lined island" />
          </div>
          <div className="tile has-img">
            <img src="/images/aerial-push.jpg" alt="Aerial view of a coach pushing a young girl into a wave on a surfboard" />
          </div>
          <div className="tile wide has-img">
            <img src="/images/board-together.jpg" alt="Ananda and Ava smiling together on a surfboard in clear turquoise water" />
          </div>
        </div>
      </section>

      <section className="band sand" id="welcome">
        <div className="in split">
          <SectionHead eyebrow="Why Go Surf Girl" title="Coaches who understand how women learn in the ocean">
            <p className="lede">
              Great surf coaching is more than telling us what to do. We need to feel safe, understood and supported, so we can
              relax and actually learn.
            </p>
            <p>
              After almost 20 years of coaching, Ananda Veras built Go Surf Girl around that idea. Every session starts with how
              you feel in the water, then builds skill, confidence and joy from there. Girls of all ages and every level are
              welcome. If you want to surf, you belong here.
            </p>
          </SectionHead>
          <div className="photo has-img">
            <img src="/images/bottom-turn.jpg" alt="Ananda Veras carving a bottom turn under a big blue wave" />
          </div>
        </div>
      </section>

      <section className="band" id="offers">
        <div className="in">
          <SectionHead eyebrow="What we offer" title="Private coaching, surf trips and online support">
            <p className="lede">
              Learn one-on-one with our coaches, bring them with you on a private surf trip, join one of our hosted surf clinics,
              or get support online, wherever you are.
            </p>
          </SectionHead>
          <div className="offers">
            <Offer where="In person · on a trip · online" title="Private surf coaching" href="#coaching" cta="Learn more">
              One-on-one coaching tailored to you, whether you&rsquo;re catching your first waves or refining your technique. Train
              with us in person, on your surf trip or online, with video analysis so you can see your progress.
            </Offer>
            <Offer where="Wherever you're headed" title="Private surf trips" href="#trips" cta="Learn more">
              Your trip, your coaches. Our team travels with you and your group, offering private coaching tailored to each
              person, for as many days as you need.
            </Offer>
            <Offer where="Australia and worldwide" title="Hosted surf clinics" href="#trips" cta="Learn more">
              Fully supported surf clinics for girls of all ages, at handpicked locations for the best waves around the globe.
            </Offer>
            <Offer where="In person" title="Mum and daughter surf coaching" href="#coaching" cta="Learn more">
              Learn to surf together. A special time to bond in the water, paddling out side by side, making memories and
              discovering a passion you can share for life. <em>Dads are welcome too.</em>
            </Offer>
            <Offer where="Online, anywhere in the world" title="Online support" href="#online" cta="Learn more">
              Video consultations with a Go Surf Girl coach: equipment reviews, feedback on clips of your surfing, and our{' '}
              <em>From Fear to Confidence</em> sessions to help you overcome your worries and surf with joy and ease.
            </Offer>
            <Offer where="Shop" title="Coach-approved surf gear" href="#shop" cta="Visit the shop">
              The surf products we use and trust: surf kits, our essential favourites and Go Surf Girl merch.
            </Offer>
          </div>
        </div>
      </section>

      <section className="band ocean quote has-bg" aria-label="Our belief">
        <div className="in">
          <blockquote>Let the girl in you have fun with the waves.</blockquote>
          <p>Go Surf Girl</p>
        </div>
      </section>

      <section className="band" id="reviews">
        <div className="in">
          <SectionHead eyebrow="Kind words" title="What our surfers say" />
          <div className="quotes">
            {testimonials.map((t, i) => (
              <figure className="q" key={i}>
                <span className="mark" aria-hidden="true">&ldquo;</span>
                <blockquote>{t.quote}</blockquote>
                <figcaption>{t.who}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band ocean gift-teaser" aria-label="Gift vouchers">
        <div className="in gift-in">
          <SectionHead eyebrow="Gift vouchers" title="Give the gift of surfing" />
          <a className="btn" href="#vouchers">See gift vouchers</a>
        </div>
      </section>

      <section className="band sand" id="instagram">
        <div className="in">
          <div className="ig-head">
            <SectionHead eyebrow={site.instagramHandle} title="Follow the journey" />
            <a className="btn line" href={site.instagram} target="_blank" rel="noopener">
              Follow on Instagram
            </a>
          </div>
          <div className="igrid">
            {instagramTiles.map(([src, alt]) => (
              <div className="tile has-img" key={src}>
                <img src={src} alt={alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
