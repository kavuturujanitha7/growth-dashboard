function TransactionTable({ data }) {
  return (
    <div className="card">
      <h2 className="section-title">Recent transactions</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customer}</td>
                <td>{t.product}</td>
                <td>{t.date}</td>
                <td>₹{t.amount.toLocaleString("en-IN")}</td>
                <td>
                  <span className={`badge badge--${t.status.toLowerCase()}`}>{t.status}</span>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan="6" className="empty">No transactions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;
