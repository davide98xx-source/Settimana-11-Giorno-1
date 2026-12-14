import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <Link to="/" className="header-brand">EpiJob:</Link>
      <nav className="header-links">
        <Link to="/">Cerca:</Link>
        <Link to="/preferiti">Preferiti</Link>
      </nav>
    </header>
  );
}

export default Header;