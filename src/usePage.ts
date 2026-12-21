import { useEffect, useState } from 'react'

export type Page = 'home' | 'about' | 'how-it-works' | 'books' | 'pricing' | 'faq' | 'contact'
const pages: Page[] = ['home', 'about', 'how-it-works', 'books', 'pricing', 'faq', 'contact']

function readHash(): Page {
  const id = window.location.hash.slice(1) as Page
  return pages.includes(id) ? id : 'home'
}

// Each nav link (#home, #about, #books, ...) shows its own page instead of scrolling
// down one long page. Hash links work on any static host with no server setup.
export function usePage(): Page {
  const [page, setPage] = useState(readHash)

  useEffect(() => {
    const onChange = () => {
      setPage(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return page
}
