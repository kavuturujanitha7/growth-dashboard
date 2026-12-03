function CustomersView({ transactions }) {
  const map = {};
  transactions.forEach((t) => {
    if (!map[t.customer]) map[t.customer] = { name: t.customer, orders: 0, spent: 0 };
    map[t.customer].orders += 1;
    map[t.customer].spent += t.status === "Completed" ? t.amount : 0;
  });
  const customers = Object.values(map);

  return (
    <div className="card">
      <h2 className="section-title">Customers</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Orders</th><th>Total spent</th></tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.name}>
                <td>{c.name}</td>
                <td>{c.orders}</td>
                <td>₹{c.spent.toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CustomersView;
