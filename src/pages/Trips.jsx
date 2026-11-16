import { Cta, Offer, PageHead, PhotoRow, SectionHead } from '../components/Blocks.jsx'
import { trips } from '../data/trips.js'

const planning = [
  ['Where to go, and where not to go yet', 'Destinations matched to your level, so the waves help you progress instead of holding you back.'],
  ['The best time to travel', 'Seasons, swell and conditions, so you arrive when the waves suit you.'],
  [
    'First-hand experience',
    'Honest insights from places Ananda and her team have surfed and coached, from barefoot bungalows on quiet coastlines to luxury island resorts in the Maldives.',
  ],
  ['Where to stay', 'Resorts, hotels and beachside stays that fit your level, your budget and the people you travel with.'],
  ['Help with your bookings', 'We can organise your trip with trusted partners, with the option to add Go Surf Girl coaches to travel with you.'],
]

export default function Trips() {
  return (
    <>
      <PageHead
        eyebrow="Travel with Go Surf Girl"
        title="Surf trips"
        lede="Join one of our hosted surf clinics, or plan a private surf trip with your own Go Surf Girl coaches."
      />
      <section className="band cards">
        <div className="in">
          <div className="offers">
            <Offer
              half
              img={{ src: '/images/watching-wave.jpg', alt: 'Two surfers with their boards watching a perfect wave break on the reef' }}
              where="Australia and worldwide"
              title="Hosted surf clinics"
              href="#calendar"
              cta="See the trip calendar"
            >
              Fully supported surf clinics for girls of all ages, at handpicked locations for the best waves around the globe.
            </Offer>
            <Offer
              half
              img={{ src: '/images/coach-kid.jpg', alt: 'Ananda and a young student giving a thumbs up on a surfboard' }}
              where="Wherever you're headed"
              title="Private surf trips"
              href="#contact"
              cta="Enquire about a private trip"
            >
              Your trip, your coaches. Our team travels with you and your group, offering private coaching tailored to each
              person, for as many days as you need.
            </Offer>
          </div>
        </div>
      </section>

      <section className="band" id="calendar">
        <div className="in">
          <SectionHead eyebrow="Trip calendar" title="Upcoming Go Surf Girl trips">
            <p className="lede">
              We run a few hosted trips each year. Join the interest list and get in touch to confirm exact dates and secure your
              spot.
            </p>
          </SectionHead>
          <div className="trips">
            {trips.map((t) => (
              <div className="trip" key={t.place}>
                <div>
                  <h3>
                    {t.page ? (
                      <a href={t.page} style={{ color: 'inherit' }}>
                        {t.place}
                      </a>
                    ) : (
                      t.place
                    )}
                  </h3>
                  <p>{t.tagline}</p>
                </div>
                <p className="when">{t.when}</p>
                <a className="btn line" href={t.page || '#contact'}>
                  {t.page ? 'See details' : 'Join interest list'}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band photos-band">
        <PhotoRow
          className="in"
          photos={[
            ['/images/resort-walk.jpg', 'A coach leading young surfers down a white sand beach to the water at a tropical resort'],
            ['/images/boat-jump.jpg', 'Jumping off a surf boat with a board into blue water, waves breaking in the distance'],
          ]}
        />
      </section>

      <section className="band ocean" id="travel">
        <div className="in">
          <div className="split travel-top">
            <SectionHead eyebrow="Surf trips · surf travel planning" title="Know where to go before you go">
              <p className="lede">
                The wrong destination can mean waves that are too big, too crowded or too mellow for you. Ananda shares what she
                has learned from years of surfing and coaching around the world, so you choose the right place for your level.
              </p>
              <Cta>
                <a className="btn" href="#contact">Plan my surf trip</a>
              </Cta>
            </SectionHead>
            <ul className="travel-list">
              {planning.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="band photos-band" style={{ paddingTop: 'clamp(56px, 8vw, 96px)' }}>
        <PhotoRow
          className="in"
          photos={[
            ['/images/two-surfers-aerial.jpg', 'Aerial view of two surfers sitting on their boards in clear turquoise water'],
            ['/images/thumbs-up.jpg', 'A smiling surfer lying on her board in turquoise water, giving two thumbs up'],
          ]}
        />
      </section>
    </>
  )
}
