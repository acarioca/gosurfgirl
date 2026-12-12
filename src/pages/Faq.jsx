import { SectionHead } from '../components/Blocks.jsx'

// Questions in display order. The three marked "kept" were already on the site and aren't covered by the new list.
const faqs = [
  [
    'Do I need any surfing experience?',
    'No. We coach every level, from your very first wave to high-performance surfing. Each session is shaped around where you are now and where you’d like to go.',
  ],
  [
    'Who is Go Surf Girl for?',
    'Girls of all ages who want to surf, or surf better. Being a girl who wants to surf is the only requirement. We also offer mum and daughter coaching, and dads are welcome too.',
  ],
  [
    // kept
    'I feel nervous in the ocean. Is this for me?',
    'Yes. Many of our surfers start out nervous. We go at your pace, choose the right conditions and keep a coach beside you in the water, so you can relax and enjoy it.',
  ],
  [
    'What’s included in an in-person session?',
    'Personal coaching in the water, a surfboard suited to your level, and video analysis so you can see your progress. Please bring your own wetsuit or rash vest, sunscreen, water and a towel.',
  ],
  [
    'Where do in-person sessions take place?',
    'We choose the best spot for the conditions on the day and your level. We’ll send you the meeting point once your session is booked.',
  ],
  [
    'What happens if the surf or weather isn’t right?',
    'Your safety comes first. If we decide the conditions aren’t safe or suitable, we’ll move your session to another time that suits you, free of charge.',
  ],
  [
    'What is your cancellation policy?',
    'You can cancel or reschedule for free up to 24 hours before your session. If you cancel with less than 24 hours’ notice, the full session fee applies.',
  ],
  [
    'Is there a minimum age for kids?',
    'There’s no strict minimum age, but we recommend children are 4 years or older. It also depends on how confident your child is in the water, so we’ll chat with you first and plan the session around them.',
  ],
  [
    'How do online sessions work?',
    'Online sessions happen by video call. After booking, we’ll send you the link. For video analysis, you can send us clips of your surfing beforehand, and we’ll go through them together.',
  ],
  [
    // kept
    'Are your coaches qualified?',
    'Ananda Veras is a Level 2 Surfing Instructor with Senior First Aid and a Working With Children Check, and almost 20 years of coaching experience.',
  ],
  [
    // kept
    'Can you coach us on holiday?',
    'Yes. On a private surf trip, our team of Go Surf Girl coaches travels with you and your group to your resort or surf destination, anywhere in the world, for as many days as you need. Ananda Veras has coached guests at luxury resorts in the Maldives.',
  ],
  [
    'How much does it cost?',
    'Get in touch through the Book Now page and we’ll send you our current prices. Online booking with prices is coming soon.',
  ],
  [
    'How do I book?',
    'Use the Book Now page to tell us what you’d like to book and when. We’ll reply by email to confirm your session.',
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
