import ContactForm from '../Components/ContactForm'
import SectionHeader from '../Components/SectionHeader'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHeader title="Contact Me" />
      <ContactForm />
    </section>
  )
}
