import { useState } from 'react'
import { navLinks, site } from '../data/content'
import type { Page } from '../usePage'

export default function NavBar({ page }: { page: Page }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="nav">
      <a className="nav__logo" href="#home">{site.name.toUpperCase()}</a>
      <button
        className="nav__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <nav id="nav-menu" className={`nav__menu${open ? ' nav__menu--open' : ''}`}>
        {navLinks.map((l) => (
          <a
            key={l.href}
            href={l.href}
            aria-current={l.href === `#${page}` ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
