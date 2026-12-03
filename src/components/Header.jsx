function Header({ title }) {
  return (
    <header className="header">
      <div>
        <h1 className="header__title">{title}</h1>
        <p className="header__subtitle">Growth Ecommerce Store Global</p>
      </div>
      <div className="header__user">Admin</div>
    </header>
  );
}

export default Header;
