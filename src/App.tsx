import Footer from './Components/Footer'
import NavBar from './Components/NavBar'
import About from './Sections/About'
import Contact from './Sections/Contact'
import Faq from './Sections/Faq'
import FeaturedWorks from './Sections/FeaturedWorks'
import Hero from './Sections/Hero'
import HowItWorks from './Sections/HowItWorks'
import Pricing from './Sections/Pricing'
import { usePage } from './usePage'

export default function App() {
  const page = usePage()

  return (
    <>
      <NavBar page={page} />
      <main>
        {page === 'home' && <Hero />}
        {page === 'about' && <About />}
        {page === 'how-it-works' && <HowItWorks />}
        {page === 'books' && <FeaturedWorks />}
        {page === 'pricing' && <Pricing />}
        {page === 'faq' && <Faq />}
        {page === 'contact' && <Contact />}
      </main>
      <Footer />
    </>
  )
}
