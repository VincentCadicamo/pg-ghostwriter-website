import { ctaLabel, hero } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <h1>{hero.heading}</h1>
      <p className="hero__intro">{hero.intro}</p>
      <div className="hero__photo">
        {hero.headshotSrc
          ? <img src={hero.headshotSrc} alt={hero.headshotAlt} />
          : <span>Headshot photo</span>}
      </div>
      <a className="btn" href="#contact">{ctaLabel}</a>
    </section>
  )
}
