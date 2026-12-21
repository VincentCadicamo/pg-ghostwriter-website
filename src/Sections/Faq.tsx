import SectionHeader from '../Components/SectionHeader'
import { faqs, policies } from '../data/content'

// Uses native <details>/<summary> so the accordion works with keyboard and screen readers
// without any extra JavaScript. The first question starts open, like the Figma frame.
export default function Faq() {
  return (
    <section id="faq" className="section">
      <SectionHeader title="FAQ" />
      <div className="faq">
        {faqs.map((item, i) => (
          <details key={i} className="faq__item" open={i === 0}>
            <summary>
              <span>{item.question}</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>

      <h3 className="policies__heading">Policies</h3>
      <ul className="policies">
        {policies.map((p) => (
          <li key={p.title}>
            <a href={p.href}>
              <span>
                <span className="policies__title">{p.title}</span>
                <span className="policies__summary">{p.summary}</span>
              </span>
              <svg viewBox="0 0 18 16" aria-hidden="true"><path d="M1 8 H16.5 M10 1.5 L16.5 8 L10 14.5" /></svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
