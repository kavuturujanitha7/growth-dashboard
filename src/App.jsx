import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import SummaryCard from "./components/SummaryCard.jsx";
import FilterBar from "./components/FilterBar.jsx";
import SalesChart from "./components/SalesChart.jsx";
import TransactionTable from "./components/TransactionTable.jsx";
import ProductsView from "./components/ProductsView.jsx";
import CustomersView from "./components/CustomersView.jsx";
import SettingsView from "./components/SettingsView.jsx";
import { transactions, REFERENCE_DATE } from "./data/transactions.js";

const DAY = 24 * 60 * 60 * 1000;

function App() {
  const [page, setPage] = useState("Dashboard");
  const [range, setRange] = useState("30");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => {
    const now = new Date(REFERENCE_DATE).getTime();
    return transactions.filter((t) => {
      const inRange = range === "all" || now - new Date(t.date).getTime() <= Number(range) * DAY;
      const matches = status === "All" || t.status === status;
      return inRange && matches;
    });
  }, [range, status]);

  const revenue = filtered.filter((t) => t.status === "Completed").reduce((sum, t) => sum + t.amount, 0);
  const pending = filtered.filter((t) => t.status === "Pending").length;
  const average = filtered.length ? Math.round(filtered.reduce((s, t) => s + t.amount, 0) / filtered.length) : 0;

  const filters = (
    <FilterBar range={range} status={status} onRangeChange={setRange} onStatusChange={setStatus} />
  );

  let view;
  if (page === "Dashboard") {
    view = (
      <>
        {filters}
        <section className="summary-grid">
          <SummaryCard title="Revenue (completed)" value={`₹${revenue.toLocaleString("en-IN")}`} icon="💰" />
          <SummaryCard title="Orders" value={filtered.length} icon="🛍️" />
          <SummaryCard title="Pending orders" value={pending} icon="⏳" />
          <SummaryCard title="Avg. order value" value={`₹${average.toLocaleString("en-IN")}`} icon="📈" />
        </section>
        <SalesChart transactions={filtered} />
        <TransactionTable data={filtered.slice(0, 5)} />
      </>
    );
  } else if (page === "Orders") {
    view = (
      <>
        {filters}
        <TransactionTable data={filtered} />
      </>
    );
  } else if (page === "Products") {
    view = <ProductsView />;
  } else if (page === "Customers") {
    view = <CustomersView transactions={transactions} />;
  } else {
    view = <SettingsView />;
  }

  return (
    <div className="app">
      <Sidebar active={page} onSelect={setPage} />
      <div className="app__main">
        <Header title={page === "Dashboard" ? "Sales Dashboard" : page} />
        <main className="content">{view}</main>
      </div>
    </div>
  );
}

export default App;
