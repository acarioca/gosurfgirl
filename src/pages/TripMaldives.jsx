import { Cta, PhotoRow } from '../components/Blocks.jsx'

const facts = [
  ['When', 'September 2027, exact dates on request'],
  ['Length', 'One week'],
  ['Levels', 'All levels welcome'],
  ['Includes', 'Daily surf coaching, video analysis, movement sessions'],
]

export default function TripMaldives() {
  return (
    <section className="band sand" id="maldives">
      <div className="in">
        <div className="clinic">
          <div className="stack">
            <p className="eyebrow">Hosted surf clinic · September 2027</p>
            <h2>Maldives</h2>
            <p className="lede">
              Ananda has spent several surf seasons coaching in the Maldives. Now she&rsquo;s returning to host a Go Surf Girl
              clinic: warm water, perfect waves and daily coaching in one of the world&rsquo;s most beautiful surf destinations.
            </p>
            <Cta>
              <a className="btn" href="#contact">Join interest list</a>
              <a className="btn line" href="#calendar">See all trips</a>
            </Cta>
          </div>
          <dl className="facts">
            {facts.map(([dt, dd]) => (
              <div key={dt}>
                <dt>{dt}</dt>
                <dd>{dd}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PhotoRow
          className="tall"
          style={{ marginTop: 12 }}
          photos={[
            ['/images/maldives-beach.jpg', 'White sand beach lined with palm trees beside a turquoise Maldives lagoon'],
            ['/images/maldives-palm.jpg', 'A leaning palm tree over white sand and turquoise water, with overwater villas behind'],
          ]}
        />
      </div>
    </section>
  )
}
