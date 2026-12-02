export default function SectionHeading({ number, eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{number}</span><span className="index-rule" /></div>
      <div className="section-heading-main">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  )
}
