import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'
import { useReveal } from './hooks/useReveal.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Coaching from './pages/Coaching.jsx'
import Trips from './pages/Trips.jsx'
import TripMaldives from './pages/TripMaldives.jsx'
import Online from './pages/Online.jsx'
import Shop from './pages/Shop.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'
import BlogPost from './pages/BlogPost.jsx'
import Privacy from './pages/Privacy.jsx'

const PAGE_COMPONENTS = {
  home: Home,
  about: About,
  coaching: Coaching,
  trips: Trips,
  'trip-maldives': TripMaldives,
  online: Online,
  shop: Shop, // only reachable while features.shop is on (see useHashRoute)
  faq: Faq,
  contact: Contact,
  post: BlogPost,
  privacy: Privacy,
}

export default function App() {
  const route = useHashRoute()
  const { page } = route
  const Page = PAGE_COMPONENTS[page]
  useReveal(page + (route.slug || ''))

  return (
    <>
      <Header page={page} />
      <main>
        <Page slug={route.slug} params={route.params} />
      </main>
      <Footer />
    </>
  )
}
