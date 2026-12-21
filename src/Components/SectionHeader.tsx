export default function SectionHeader({ title }: { title: string }) {
  return (
    <div className="section-header">
      <span className="section-header__line" aria-hidden="true" />
      <h2>{title}</h2>
      <span className="section-header__line" aria-hidden="true" />
    </div>
  )
}
