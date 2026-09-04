import './SectionLabel.css';

export default function SectionLabel({ number, text }) {
  return (
    <div className="section-label reveal">
      <span className="section-label__number">{number}</span>
      <span className="section-label__separator">—</span>
      <span className="section-label__text">{text}</span>
    </div>
  );
}
