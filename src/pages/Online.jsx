import { posts } from '../data/posts.jsx'
import { Cta, SectionHead, Steps, Topics } from '../components/Blocks.jsx'

const consultationTopics = [
  [
    'Your equipment',
    'Is your board, fin setup, leash and wetsuit right for your level, your body and your local waves? Get advice on what to keep and what to buy next.',
  ],
  [
    'Challenges in the water',
    'Fear after a wipeout, feeling stuck at the same level, crowded line-ups or surf etiquette. Talk it through with someone who understands.',
  ],
  ['Your surfing on video', 'Send clips before the call and review your technique together, frame by frame, with clear tips on what to change.'],
  ['Reading the ocean', 'How to read forecasts, tides and wind, and choose the right spot and conditions for your level.'],
  ['Surf fitness and mobility', 'Exercises from yoga, Pilates and strength training to help you paddle stronger, pop up faster and prevent injury.'],
  [
    'Planning a surf trip',
    <>
      Choosing a destination, the season and the right waves for you. For a full trip plan, see{' '}
      <a href="#travel">surf travel planning</a>.
    </>,
  ],
]

const consultationSteps = [
  ['Book your session', 'Choose a time and length that suit you, from anywhere in the world.'],
  ["Share what's on your mind", 'Answer a few questions and send photos of your gear or clips of your surfing beforehand.'],
  ['Meet your coach online', 'A video call focused on you, with clear steps to take into your next session.'],
]

const mindsetTopics = [
  ['Calm in the water', 'Tools to manage fear, nerves and wipeouts: breathing, reading the conditions and a clear plan that keeps you calm in any situation.'],
  ['You belong out there', 'Own your place in the line-up as a woman who surfs. Take your waves, speak up, and stop waiting for permission.'],
  ['Progress without comparison', 'Set goals that are yours, celebrate the small wins and stop measuring yourself against anyone else.'],
  ['Every wipeout teaches you', 'See mistakes as part of learning, so you keep improving instead of giving up when it gets hard.'],
  ['Your pre-surf routine', 'A short routine of breath, focus and intention, so you paddle out relaxed, positive and ready.'],
  ['Confidence beyond the waves', 'The belief you build in the ocean comes home with you, into work, family and everything you take on.'],
]

const blogTeasers = [
  ['Overcoming fear in the ocean', 'What to do when big waves or wipeouts make you nervous.'],
  ['Surfing at any age', 'Starting or coming back to surfing in your 30s, 40s, 50s and beyond.'],
  ['Why learn from a female coach', 'How women learn in the water, and why it makes a difference.'],
]

export default function Online() {
  return (
    <>
      <section className="band sand" id="online">
        <div className="in">
          <div className="split online-intro">
            <SectionHead eyebrow="Online support" title="Your surf coach, one call away">
              <p className="lede">
                Book a video consultation with a Go Surf Girl coach, wherever you are in the world. It&rsquo;s personal coaching
                for everything around your surfing, not just the time in the water.
              </p>
              <p className="lede">
                Come with your questions and goals, and get expert feedback on your equipment. Your coach listens, gives honest
                advice and helps you leave with a clear plan for your next sessions.
              </p>
              <Cta>
                <a className="btn" href="#contact">Book a consultation</a>
              </Cta>
              <p style={{ color: 'var(--muted)' }}>
                Looking for ongoing coaching instead? See <a href="#coaching">online private coaching</a>.
              </p>
            </SectionHead>
            <div className="photo has-img">
              <img src="/images/online.jpg" alt="A surfer carving a turn through golden spray at sunset" />
            </div>
          </div>
          <h3 className="sub">What we can cover in your consultation</h3>
          <Topics items={consultationTopics} />
          <h3 className="sub">How a consultation works</h3>
          <Steps items={consultationSteps} />
        </div>
      </section>

      <section className="band" id="mindset">
        <div className="in">
          <SectionHead
            eyebrow="Online support"
            title={
              <>
                <em>From Fear to Confidence</em> sessions
              </>
            }
          >
            <p className="lede">
              A video call where you can talk openly about your fears in the water, whether it&rsquo;s big waves, wipeouts, crowds
              or a bad experience you can&rsquo;t shake.
            </p>
            <p className="lede">
              Your coach listens without judgment, helps you understand what&rsquo;s holding you back, and gives you simple,
              positive tools to move forward and enjoy surfing again. Our approach draws on years of working with women, as well
              as yoga, breathwork and sports training.
            </p>
          </SectionHead>
          <h3 className="sub">What you&rsquo;ll work on</h3>
          <Topics items={mindsetTopics} />
          <p style={{ marginTop: 32, maxWidth: '65ch' }}>Book a single session, or add them to your online private coaching.</p>
          <Cta style={{ marginTop: 20 }}>
            <a className="btn" href="#contact">Book a From Fear to Confidence session</a>
          </Cta>
          <p style={{ marginTop: 20, fontSize: 12, color: 'var(--muted)', maxWidth: '70ch' }}>
            <em>From Fear to Confidence</em> sessions are surf coaching, not therapy. If you&rsquo;re living with anxiety or another
            mental health condition, we recommend also speaking with a qualified professional.
          </p>
        </div>
      </section>

      <section className="band sand" id="blog">
        <div className="in">
          <SectionHead eyebrow="Blog" title="Stories, tips and advice">
            <p className="lede">
              Articles for girls of all ages who surf, from the Go Surf Girl coaches. Here&rsquo;s a taste of what&rsquo;s coming.
            </p>
          </SectionHead>
          <div className="post-list">
            {posts.map((post) => (
              <a className="post-card" href={`#blog/${post.slug}`} key={post.slug}>
                <div className="post-card-img">
                  <img src={post.image} alt={post.imageAlt} loading="lazy" />
                </div>
                <div className="post-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
              </a>
            ))}
          </div>
          <Topics items={blogTeasers} />
        </div>
      </section>
    </>
  )
}
