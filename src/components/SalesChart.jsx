function SalesChart({ transactions }) {
  const totals = {};
  transactions.forEach((t) => {
    totals[t.date] = (totals[t.date] || 0) + t.amount;
  });
  const days = Object.keys(totals).sort();
  const max = Math.max(...Object.values(totals), 1);
  const slot = 600 / Math.max(days.length, 1);
  const barWidth = Math.min(slot * 0.6, 48);

  return (
    <div className="card chart">
      <h2 className="section-title">Revenue by day</h2>
      {days.length === 0 ? (
        <p className="empty">No data for the selected filters.</p>
      ) : (
        <svg className="chart__svg" viewBox="0 0 600 220" role="img" aria-label="Revenue by day bar chart">
          {days.map((day, i) => {
            const h = (totals[day] / max) * 170;
            const x = i * slot + (slot - barWidth) / 2;
            return (
              <g key={day}>
                <rect className="chart__bar" x={x} y={180 - h} width={barWidth} height={h} rx="4" />
                <text className="chart__label" x={x + barWidth / 2} y={200} textAnchor="middle">
                  {day.slice(5)}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

export default SalesChart;
