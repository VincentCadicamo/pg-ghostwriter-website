// All site copy lives here so it can be edited without touching components.
// Replace the placeholder text with real content as it's ready.

export const site = {
  name: 'Paul Guzzo',
  tagline: 'TAG LINE',
  email: 'hello@paulguzzo.com',
  phone: '(555) 555-5555',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Books', href: '#books' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  heading: 'Lorem ipsum dolor',
  intro:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
  headshotSrc: '', // e.g. '/headshot.jpg' once the photo is in /public
  headshotAlt: 'Portrait of Paul Guzzo',
}

export const featuredWorks = {
  heading: 'Featured Works',
  intro:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
}

export type Book = {
  title: string
  review: string
  reviewer: string
  reviewerPhoto?: string // e.g. '/reviewers/jane.jpg' in /public; a gray circle shows until then
}

export const books: Book[] = [
  { title: 'Book One', review: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.', reviewer: 'Client Name' },
  { title: 'Book Two', review: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.', reviewer: 'Client Name' },
  { title: 'Book Three', review: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.', reviewer: 'Client Name' },
]

// Set to true to turn the book carousel's arrows and dots back on.
export const carouselEnabled = false

export const bookTypes = ['Memoir', 'Business / Leadership', 'Family history', 'Self-help', 'Fiction', 'Other']

export const ctaLabel = 'Book a free consultation'

