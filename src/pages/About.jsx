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

// Team photos — swap a file here to change someone's profile photo.
// `position` sets which part of the photo stays in frame (CSS object-position).
const teamPhotos = {
  anne: {
    src: '/images/anne-dos-santos-profile.jpg',
    alt: 'Anne Dos Santos smiling with both arms raised as she rides out of a turquoise barrel',
    position: '50% 40%',
  },
  gabi: {
    src: '/images/gabi-cavalcante-profile.jpg',
    alt: 'Gabi Cavalcante, Go Surf Girl assistant coach',
    position: '50% 35%',
  },
}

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
            img={teamPhotos.anne.src}
            alt={teamPhotos.anne.alt}
            imgStyle={{ objectPosition: teamPhotos.anne.position }}
            role="Ambassador and surf coach"
            name="Anne Dos Santos"
          >
            <p>
              Anne caught her very first wave with Ananda at eight years old. Ananda is her aunt and has been her coach from day
              one, and she still is today. That first wave started a journey that has taken Anne around the world as a
              professional surfer, including memorable sessions at Jaws, Teahupo&rsquo;o and Shipstern Bluff. Today Anne enjoys
              giving back, and she&rsquo;s happy to coach surfers of all levels, from first waves to barrels.
            </p>
            <h4 className="member-sub">Why train with Anne</h4>
            <p>
              Anne has been lucky to surf some of the most powerful waves in the world and to compete at a high level. Along the
              way she learned a lot about technique, reading waves and the mindset it takes to commit, and she loves passing that
              on. It&rsquo;s still not common to find a female coach who has surfed at this level, and Anne feels grateful to be
              able to share what she&rsquo;s learned with the women she coaches.
            </p>
            <h4 className="member-sub">Anne as a coach</h4>
            <p>
              Anne has more than 10 years&rsquo; experience as a surf coach, including time as a surf guide in the Maldives. She
              remembers what it was like to start out scared: &ldquo;At the start of my surfing journey, it was a lot of crying and
              being afraid,&rdquo; she says. That memory helps her understand the women she coaches, and support them through fear
              one wave at a time.
            </p>
            <p>
              Cheerful, tenacious and always smiling, Anne brings energy, warmth and a love of freedom to every session.
            </p>
            <p className="member-quote">
              <em>
                &ldquo;I hope that by sharing my dreams with you it also lights your inner fire to chase yours.&rdquo; &mdash; Anne
              </em>
            </p>
          </Member>

          <Member
            img={teamPhotos.gabi.src}
            alt={teamPhotos.gabi.alt}
            imgStyle={{ objectPosition: teamPhotos.gabi.position }}
            role="Ambassador and Assistant Coach"
            name="Gabi Cavalcante"
          >
            <p>
              Gabi brings a love of the ocean, a big smile and a real gift for making people feel at ease. Whether she&rsquo;s
              helping a first-timer catch her first wave or guiding a group along the coast, she makes sure everyone feels safe,
              comfortable and confident in the water.
            </p>
            <h4 className="member-sub">Gabi as a coach</h4>
            <p>
              Gabi is a surf instructor and personal trainer. She has taught surf and kayaking lessons on the Queensland coast,
              coached skateboarding for children, and guided groups of more than 30 people on multi-day trips on K&rsquo;gari.
              Years of working in a surf shop mean she knows her boards and gear, so she can help you find the right board for your
              level. Her personal training background also helps her coach the strength and fitness that make paddling and popping
              up easier.
            </p>
            <h4 className="member-sub">Safety first</h4>
            <p>
              Gabi is trained in water safety rescue, first aid and CPR, holds a Working with Children Check (Blue Card) and
              volunteers with the SES, so first-timers and parents can relax knowing they&rsquo;re in careful hands.
            </p>
            <p>Warm, social and always up for an adventure, Gabi loves sharing the joy of the ocean with girls of all ages.</p>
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
