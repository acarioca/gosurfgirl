import { SectionHead } from '../components/Blocks.jsx'

const faqs = [
  [
    'Do I need any surfing experience?',
    'No. We coach every level, from women who have never touched a board to experienced surfers chasing high performance.',
  ],
  [
    'Who can join?',
    'Girls of all ages who want to surf. Mums (and dads) can also learn alongside their girls in our mum and daughter sessions.',
  ],
  [
    'I feel nervous in the ocean. Is this for me?',
    'Yes. Many of our surfers start out nervous. We go at your pace, choose the right conditions and keep a coach beside you in the water, so you can relax and enjoy it.',
  ],
  [
    'What do I need to bring?',
    "Swimwear, sunscreen, a towel and a water bottle. We'll confirm what's provided, such as boards and wetsuits, when you book.",
  ],
  [
    'Are your coaches qualified?',
    'Ananda Veras is a Level 2 Surfing Instructor with Senior First Aid and a Working With Children Check, and almost 20 years of coaching experience.',
  ],
  [
    'Can you coach us on holiday?',
    'Yes. On a private surf trip, our team of Go Surf Girl coaches travels with you and your group to your resort or surf destination, anywhere in the world, for as many days as you need. Ananda Veras has coached guests at luxury resorts in the Maldives.',
  ],
]

export default function Faq() {
  return (
    <section className="band" id="faq">
      <div className="in">
        <SectionHead eyebrow="Good to know" title="Questions we hear often" />
        <div className="faq">
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
