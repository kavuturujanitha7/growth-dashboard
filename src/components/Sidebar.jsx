const links = ["Dashboard", "Orders", "Products", "Customers", "Settings"];

function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">🌿 Growth Store</div>
      <nav className="sidebar__nav">
        {links.map((link) => (
          <button
            key={link}
            type="button"
            className={link === active ? "sidebar__link sidebar__link--active" : "sidebar__link"}
            onClick={() => onSelect(link)}
          >
            {link}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
