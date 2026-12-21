import BookCarousel from '../Components/BookCarousel'
import SectionHeader from '../Components/SectionHeader'
import { books, featuredWorks } from '../data/content'

export default function FeaturedWorks() {
  return (
    <section id="books" className="section">
      <SectionHeader title={featuredWorks.heading} />
      <p className="section__intro">{featuredWorks.intro}</p>
      <BookCarousel books={books} />
    </section>
  )
}
