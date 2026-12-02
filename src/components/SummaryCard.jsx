function SummaryCard({ title, value, icon }) {
  return (
    <div className="card summary-card">
      <div className="summary-card__icon">{icon}</div>
      <div>
        <p className="summary-card__title">{title}</p>
        <p className="summary-card__value">{value}</p>
      </div>
    </div>
  );
}

export default SummaryCard;
