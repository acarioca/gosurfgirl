import { Cta, Offer, PageHead, SectionHead, Steps } from '../components/Blocks.jsx'

const steps = [
  ['Tell us about you', 'Share where you are, your level, your goals and anything that worries you in the ocean. There are no silly questions.'],
  [
    'We find the best way forward',
    "We recommend the option that suits you, whether that's in person, on your next surf trip or online, then match you with the right coach and plan your sessions.",
  ],
  [
    'Ride waves with confidence',
    'Paddle out with a clear plan and the support of a coach who tracks your goals and holds you accountable, so you keep improving with every session.',
  ],
]

export default function Coaching() {
  return (
    <>
      <PageHead
        eyebrow="Coaching with Go Surf Girl"
        title="Private coaching"
        lede="One-on-one surf coaching for girls of all ages, at your pace and at your level. Train with us in person, on your surf trip or online."
      />
      <section className="band cards">
        <div className="in">
          <div className="offers">
            <Offer
              half
              img={{ src: '/images/lesson-lagoon.jpg', alt: 'Ananda coaching a student lying on surfboards in a turquoise lagoon' }}
              where="In person"
              title="Private surf coaching"
              href="#contact"
              cta="Book a session"
            >
              One-on-one sessions in the water, tailored to you, whether you&rsquo;re catching your first waves or refining your
              technique. Includes video analysis so you can see your progress.
            </Offer>
            <Offer
              half
              img={{
                src: '/images/resort-walk.jpg',
                alt: 'A coach leading young surfers down a white sand beach to the water at a tropical resort',
              }}
              where="On your surf trip"
              title="Private surf trips"
              href="#trips"
              cta="See private surf trips"
            >
              Your trip, your coaches. Our team travels with you and your group, offering private coaching tailored to each
              person, for as many days as you need.
            </Offer>
            <Offer
              half
              img={{ src: '/images/online.jpg', alt: 'A surfer carving a turn through golden spray at sunset' }}
              where="Online"
              title="Online private coaching"
              href="#contact?interest=Online%20private%20coaching"
              cta="Book now"
            >
              Ongoing one-on-one coaching from anywhere in the world. Send your clips for video analysis and work on technique,
              manoeuvres and surf theory, plus physical conditioning with yoga, Pilates, breathwork and personal training for
              paddle power and a faster pop-up.
            </Offer>
            <Offer
              half
              img={{
                src: '/images/ananda-board.jpg',
                alt: 'Ananda Veras walking along the beach with her surfboard, Ava smiling behind her',
                style: { objectPosition: '50% 8%' },
              }}
              where="In person"
              title="Mum and daughter surf coaching"
              href="#contact"
              cta="Book a session"
            >
              Learn to surf together. A special time to bond in the water, paddling out side by side, making memories and
              discovering a passion you can share for life. <em>Dads are welcome too.</em>
            </Offer>
          </div>
          <p className="lede" style={{ marginTop: 32 }}>
            Just need one session of advice?{' '}
            <a className="more" href="#online">
              See online support
            </a>
          </p>
        </div>
      </section>
      <section className="band sand" id="how">
        <div className="in">
          <SectionHead eyebrow="How it works" title="From first message to first wave" />
          <Steps items={steps} />
          <Cta style={{ marginTop: 40 }}>
            <a className="btn" href="#contact">Get in touch now</a>
          </Cta>
        </div>
      </section>
    </>
  )
}
