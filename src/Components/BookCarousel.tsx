import { useState } from 'react'
import { carouselEnabled, type Book } from '../data/content'
import Book3D from './Book3D'

export default function BookCarousel({ books }: { books: Book[] }) {
  const [active, setActive] = useState(Math.min(1, books.length - 1))
  const count = books.length
  const go = (step: number) => {
    if (carouselEnabled) setActive((i) => (i + step + count) % count)
  }
  const at = (offset: number) => books[(active + offset + count) % count]
  const current = books[active]

  return (
    <div className="carousel" aria-roledescription="carousel" aria-label="Featured books">
      <div className="carousel__stage">
        <button className="carousel__arrow" aria-label="Previous book" disabled={!carouselEnabled} onClick={() => go(-1)}>
          <svg viewBox="0 0 18 16" aria-hidden="true"><path d="M17 8 H1.5 M8 1.5 L1.5 8 L8 14.5" /></svg>
        </button>
        <div className="carousel__books">
          {count > 2 && <div className="carousel__book carousel__book--side"><Book3D title={at(-1).title} /></div>}
          <div className="carousel__book carousel__book--center"><Book3D title={current.title} /></div>
          {count > 1 && <div className="carousel__book carousel__book--side"><Book3D title={at(1).title} /></div>}
        </div>
        <button className="carousel__arrow" aria-label="Next book" disabled={!carouselEnabled} onClick={() => go(1)}>
          <svg viewBox="0 0 18 16" aria-hidden="true"><path d="M1 8 H16.5 M10 1.5 L16.5 8 L10 14.5" /></svg>
        </button>
      </div>

      <div className="carousel__dots" role="tablist" aria-label="Choose a book">
        {books.map((b, i) => (
          <button
            key={b.title}
            role="tab"
            aria-selected={i === active}
            aria-label={b.title}
            className={`carousel__dot${i === active ? ' carousel__dot--active' : ''}`}
            disabled={!carouselEnabled}
            onClick={() => setActive(i)}
          />
        ))}
      </div>

      <figure className="review" aria-live="polite">
        <div className="review__photo">
          {current.reviewerPhoto && <img src={current.reviewerPhoto} alt={current.reviewer} />}
        </div>
        <span className="review__divider" aria-hidden="true" />
        <blockquote className="review__text">
          <p>{current.review}</p>
        </blockquote>
      </figure>
    </div>
  )
}
