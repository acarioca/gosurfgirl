// Contact details and links.
export const site = {
  instagram: 'https://www.instagram.com/gosurfgirl',
  instagramHandle: '@gosurfgirl',
  whatsapp: 'https://wa.me/', // TODO: add the business number, e.g. https://wa.me/61400000000
  domain: 'gosurfgirl.com',
  email: 'hello@gosurfgirl.com',
  // Where the enquiry form sends. FormSubmit (formsubmit.co) emails each enquiry to this address, no account needed.
  // The very first enquiry triggers an activation email to hello@gosurfgirl.com: click "Activate" in it once.
  // After activating, FormSubmit gives a random alias; you can swap the email below for it to hide the address.
  formEndpoint: 'https://formsubmit.co/ajax/hello@gosurfgirl.com',
  // Hero background video (optional). Drop an .mp4 in public/videos/ and set e.g. '/videos/hero.mp4'.
  // Keep it short (10–20s loop), muted, ~1920px wide, under ~6MB. Leave empty to show the photo.
  heroVideo: '',
  heroPoster: '/images/golden-barrel.jpg',
}

// On/off switches for parts of the site that are hidden for now.
export const features = {
  // WhatsApp buttons in the header, mobile menu and footer. Turn on once `site.whatsapp` has the business number.
  whatsapp: false,
  // The Shop page (with gift vouchers) and its menu/footer link. While off, links to it go to the enquiry form.
  shop: false,
}

// Where Shop links point while the Shop is hidden.
export const shopHref = features.shop ? '#shop' : '#contact'
export const vouchersHref = features.shop ? '#vouchers' : '#contact'

export const nav = [
  { href: '#coaching', label: 'Private coaching' },
  { href: '#trips', label: 'Surf trips' },
  { href: '#online', label: 'Online support' },
  { href: '#about', label: 'About us' },
  { href: '#shop', label: 'Shop', hidden: !features.shop },
  { href: '#faq', label: 'FAQ' },
].filter((item) => !item.hidden)
