import Logo from '../components/Logo.jsx'
import { Cta, SectionHead } from '../components/Blocks.jsx'

const products = [
  {
    img: '/images/surf-kit.svg',
    alt: 'Illustration of a surf kit: Go Surf Girl rash vest, fin, leash, surf wax, sunscreen and a striped towel',
    title: 'Surf kits',
    text: 'Everything you need for your first sessions, put together by our coaches in one kit.',
  },
  {
    img: '/images/shop-favourites.jpg',
    alt: 'Close-up of a wave bracelet and an Aloha bangle, with a hibiscus flower by the sea',
    title: 'Our essential favourites',
    text: 'The single surf essentials we use and trust, sold one by one.',
  },
  {
    img: '/images/merch.svg',
    alt: 'Illustration of Go Surf Girl merchandise: a T-shirt, cap and tote bag with the logo',
    title: 'Go Surf Girl merch',
    text: 'Caps, T-shirts and tote bags with the Go Surf Girl logo.',
  },
]

function VoucherCard() {
  return (
    <div className="vmini" role="img" aria-label="Go Surf Girl gift voucher">
      <div className="vm-left">
        <div className="vm-seal">
          <Logo stroke="#F7F3EC" strokeWidth={2.6} />
          <span>
            G<i>o</i> S<i>urf</i> G<i>irl</i>
          </span>
        </div>
        <p className="vm-gv">GIFT VOUCHER</p>
        <p className="vm-slogan">Ride waves with confidence</p>
      </div>
      <div className="vm-right">
        <p className="vm-title">A gift of surfing</p>
        <p className="vm-field">FOR</p>
        <p className="vm-field">FROM</p>
        <p className="vm-field">YOUR GIFT</p>
        <p className="vm-field">MESSAGE</p>
      </div>
    </div>
  )
}

export default function Shop() {
  return (
    <>
      <section className="band sand" id="shop">
        <div className="in">
          <div className="ig-head">
            <SectionHead eyebrow="Shop" title="The Go Surf Girl shop">
              <p className="lede">Coach-approved surf gear: the products we use and trust in the water, plus Go Surf Girl merch.</p>
            </SectionHead>
            <a className="btn line" href="#contact">Enquire to order</a>
          </div>
          <div className="shop">
            {products.map((p) => (
              <article className="product" key={p.title}>
                <div className="tile has-img">
                  <img src={p.img} alt={p.alt} loading="lazy" />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a className="more" href="#contact">Enquire to order</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="vouchers">
        <div className="in split">
          <SectionHead eyebrow="Gift vouchers" title="Give the gift of surfing">
            <p className="lede">
              Know a girl of any age who dreams of riding waves? A Go Surf Girl gift voucher lets her start, or keep going, with a
              coach who understands.
            </p>
            <ul className="vlist">
              <li>A private surf coaching session</li>
              <li>A mum and daughter session</li>
              <li>
                An online <em>From Fear to Confidence</em> session
              </li>
              <li>Any amount, to use on coaching, online support or a surf trip</li>
            </ul>
            <ol className="vsteps">
              <li>Tell us what you&rsquo;d like to give and who it&rsquo;s for.</li>
              <li>We&rsquo;ll send a beautiful voucher by email, ready to print or forward.</li>
              <li>She books her session at a time that suits her.</li>
            </ol>
            <Cta>
              <a className="btn" href="#contact">Buy a gift voucher</a>
            </Cta>
            <p style={{ fontSize: 12, color: 'var(--muted)' }}>Valid for 3 years from the date of purchase.</p>
          </SectionHead>
          <VoucherCard />
        </div>
      </section>
    </>
  )
}
