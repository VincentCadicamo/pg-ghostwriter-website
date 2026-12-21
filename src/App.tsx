import Footer from './Components/Footer'
import NavBar from './Components/NavBar'
import Contact from './Sections/Contact'
import FeaturedWorks from './Sections/FeaturedWorks'
import Hero from './Sections/Hero'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <FeaturedWorks />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
