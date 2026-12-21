// Gray outline of a hardcover book turned 30° to the right (matches the Figma "3D Book" component).
export default function Book3D({ title }: { title: string }) {
  return (
    <svg className="book3d" viewBox="0 0 298 500" role="img" aria-label={title}>
      <ellipse className="book3d__shadow" cx="150" cy="472" rx="150" ry="20" />
      <g className="book3d__lines">
        <path d="M5.38 460.25 L34.89 476.05 L34.89 37.72 L4.00 28.62 Z" />
        <path d="M34.89 476.05 L282.90 431.80 L294.12 12.27 L34.89 37.72 Z" />
        <path d="M4.00 28.62 L34.89 37.72 L294.12 12.27 L260.48 4.00 Z" />
        <path d="M11.02 28.94 L36.80 36.50 L284.69 12.21 L256.71 5.31 Z" />
        <path d="M48.71 473.58 L49.37 36.30" />
      </g>
    </svg>
  )
}
