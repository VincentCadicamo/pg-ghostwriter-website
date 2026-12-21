import Footer from './Components/Footer'
import NavBar from './Components/NavBar'
import About from './Sections/About'
import Contact from './Sections/Contact'
import Faq from './Sections/Faq'
import FeaturedWorks from './Sections/FeaturedWorks'
import Hero from './Sections/Hero'
import HowItWorks from './Sections/HowItWorks'
import Pricing from './Sections/Pricing'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <FeaturedWorks />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
