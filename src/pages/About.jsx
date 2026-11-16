import { PhotoRow, SectionHead } from '../components/Blocks.jsx'

const avaFacts = [
  ['Age', '3'],
  ['Surfing since', 'Day one'],
  ['Loves', 'Swimming, skating, singing, dolls and pretty dresses'],
  ['Passport stamps', 'Hawaii, New Zealand, Maldives and Indonesia'],
  ['Favourite wave', 'The next one'],
  ['Energy level', 'Sky high'],
]

const anandaCreds = [
  'Level 2 Surfing Instructor',
  'Bachelor of Physical Education',
  'Yoga, Mat and Reformer Pilates teacher',
  'Personal Trainer, Cert IV',
  'Senior First Aid',
  'Working With Children Check',
]

const gallery = [
  ['/images/surf-blue.jpg', 'Riding a clear blue wave under a bright sky'],
  ['/images/surf-sunrise.jpg', 'Riding a wave into the morning sun'],
  ['/images/surf-golden.jpg', 'Carving a powerful turn at golden hour'],
  ['/images/barrel-closeup.jpg', 'Crouched inside a curling turquoise wave in a blue rash vest'],
  ['/images/golden-barrel.jpg', 'Racing along a glassy barrelling wave in late afternoon light'],
  ['/images/paddle-smile.jpg', 'Paddling out and smiling at the camera'],
]

function Member({ img, alt, imgStyle, role, name, children }) {
  return (
    <div className="split lead-member">
      <div className="photo has-img">
        <img src={img} alt={alt} style={imgStyle} loading="lazy" />
      </div>
      <div className="stack">
        <p className="role">{role}</p>
        <h3 className="big">{name}</h3>
        {children}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="band sand" id="team">
        <div className="in">
          <SectionHead eyebrow="The team" title="Meet the Surf Girls">
            <p className="lede">
              A handpicked team of expert coaches who understand women in the water, and love helping girls of all ages feel at
              home in the ocean.
            </p>
          </SectionHead>

          <Member
            img="/images/ananda-barrel.jpg"
            alt="Ananda Veras crouched low in the barrel of a clear turquoise wave, a friend cheering from the shoulder"
            imgStyle={{ objectPosition: '53% 50%' }}
            role="Founder and head coach"
            name="Ananda Veras"
          >
            <p>
              Ananda has been surfing for 20 years and coaching for almost as long, from nervous first-timers to high-performance
              surfers. Largely self-taught in the water, she knows what it feels like to figure it out alone, and that shaped the
              patient, encouraging coach she is today.
            </p>
            <p>
              She has run surf programs at luxury resorts in the Maldives, including The Perfect Wave and Niyama Private Islands,
              and brings a background in yoga, Pilates and fitness to every session. She leads a handpicked team of expert
              coaches.
            </p>
            <ul className="creds">
              {anandaCreds.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Member>

          <Member
            img="/images/anne.jpg"
            alt="Anne launching a turn off the lip of a sparkling wave"
            role="Ambassador and surf coach"
            name="Anne"
          >
            <p>
              Born in Brazil and raised on Sydney&rsquo;s Northern Beaches from the age of eight, Anne was first inspired to surf by
              her aunt, Ananda. Today she is a fearless big-wave and barrel surfer, charging heavy waves like Shipstern Bluff and
              Teahupo&rsquo;o and paddling into Jaws in Hawaii. She also stars in the surf film <em>Twenty Two</em>.
            </p>
            <p>
              Small in stature but big in heart, Anne shows every Go Surf Girl what&rsquo;s possible when you believe in yourself.
              She balances her training with yoga and surf coaching, and out of the water you&rsquo;ll find her playing guitar,
              singing and skating.
            </p>
          </Member>

          <Member
            img="/images/sunset-board.jpg"
            alt="Silhouette of a surfer in the water holding up her board at sunset"
            role="Surf coach"
            name="Gabi"
          >
            <p>
              Gabi lives for the ocean. You&rsquo;ll find her in the water most mornings, chasing everything from clean point waves
              to fun beach breaks, and she&rsquo;s backed by some of Australia&rsquo;s favourite surf brands.
            </p>
            <p>
              Creative, warm and full of good energy, Gabi loves helping women find their flow in the water. Out of the surf
              she&rsquo;s behind the camera making videos, or rolling around town on her skateboard.
            </p>
          </Member>

          <Member
            img="/images/ava-1.jpg"
            alt="Ava riding a surfboard in clear tropical water, with Ananda laughing behind her"
            role="Go Surf Girl mascot"
            name="Ava"
          >
            <p>
              Meet Ava, Ananda&rsquo;s daughter and the youngest Go Surf Girl. She caught her first barrel before she was even born,
              riding along inside Mum&rsquo;s belly, and she&rsquo;s been chasing the next one ever since.
            </p>
            <dl className="kid-facts">
              {avaFacts.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
            <p className="kid-inspire">
              Ava is our reminder that the ocean belongs to every girl, at every age. Start small, stay curious, and let the girl
              in you go surf.
            </p>
          </Member>
        </div>
      </section>

      <section className="band">
        <div className="in">
          <SectionHead eyebrow="In the water" title="From first waves to high performance" />
          <PhotoRow photos={gallery} cols="three" style={{ marginTop: 36 }} />
        </div>
      </section>
    </>
  )
}
