const links = ["Dashboard", "Orders", "Products", "Customers", "Settings"];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">🌿 Growth Store</div>
      <nav className="sidebar__nav">
        {links.map((link, i) => (
          <a key={link} href="#!" className={i === 0 ? "sidebar__link sidebar__link--active" : "sidebar__link"}>
            {link}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
