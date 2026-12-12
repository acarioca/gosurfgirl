// Hosted trip calendar. `page` links a trip to its own detail page.
// Set `hidden: true` to take a trip off the calendar without deleting it.
const allTrips = [
  { place: 'Australia', tagline: 'Sydney wave pool', when: '2027 · dates TBC' },
  { place: 'Indonesia', tagline: 'Warm water and world-class reef breaks', when: 'July 2027', hidden: true },
  { place: 'Maldives', tagline: 'Turquoise lagoons and island life', when: '2027 · dates TBC', page: '#trip-maldives' },
  { place: 'Philippines', tagline: 'Tropical swell, off the beaten path', when: 'November 2027', hidden: true },
]

export const trips = allTrips.filter((t) => !t.hidden)
