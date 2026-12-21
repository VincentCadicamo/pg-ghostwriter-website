import { useState, type FormEvent } from 'react'
import { bookTypes, ctaLabel } from '../data/content'

// TODO: connect to a form service (e.g. Formspree or Netlify Forms) before launch.
// For now the form validates in the browser and shows a thank-you message.
export default function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return <p className="form__thanks" role="status">Thank you! I'll be in touch within two business days.</p>
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label className="form__field">
        <span>Name</span>
        <input name="name" type="text" autoComplete="name" placeholder="Your full name" required />
      </label>
      <label className="form__field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </label>
      <label className="form__field">
        <span>Phone number</span>
        <input name="phone" type="tel" autoComplete="tel" placeholder="(555) 555-5555" />
      </label>
      <label className="form__field">
        <span>Book type</span>
        <select name="bookType" defaultValue="" required>
          <option value="" disabled>Select a book type</option>
          {bookTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="form__field">
        <span>Message</span>
        <textarea name="message" rows={5} placeholder="Tell me a little about your story or idea" />
      </label>
      <button className="btn" type="submit">{ctaLabel}</button>
    </form>
  )
}
