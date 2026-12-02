function FilterBar({ range, status, onRangeChange, onStatusChange }) {
  return (
    <div className="filter-bar">
      <label className="filter-bar__field">
        Date range
        <select value={range} onChange={(e) => onRangeChange(e.target.value)}>
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="all">All time</option>
        </select>
      </label>
      <label className="filter-bar__field">
        Status
        <select value={status} onChange={(e) => onStatusChange(e.target.value)}>
          <option value="All">All</option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="Refunded">Refunded</option>
        </select>
      </label>
    </div>
  );
}

export default FilterBar;
