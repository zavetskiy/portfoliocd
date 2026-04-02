export default function SectionHeader({ kicker, title }) {
  return (
    <div className="section-header">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
    </div>
  );
}
