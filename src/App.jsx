import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import { useHashRoute } from './hooks/useHashRoute.js'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Coaching from './pages/Coaching.jsx'
import Trips from './pages/Trips.jsx'
import TripMaldives from './pages/TripMaldives.jsx'
import Online from './pages/Online.jsx'
import Shop from './pages/Shop.jsx'
import Faq from './pages/Faq.jsx'
import Contact from './pages/Contact.jsx'

const PAGE_COMPONENTS = {
  home: Home,
  about: About,
  coaching: Coaching,
  trips: Trips,
  'trip-maldives': TripMaldives,
  online: Online,
  shop: Shop,
  faq: Faq,
  contact: Contact,
}

export default function App() {
  const { page } = useHashRoute()
  const Page = PAGE_COMPONENTS[page]

  return (
    <>
      <div className="draft">Website draft · photos, prices and links to be added</div>
      <Header page={page} />
      <main>
        <Page />
      </main>
      <Footer />
    </>
  )
}
