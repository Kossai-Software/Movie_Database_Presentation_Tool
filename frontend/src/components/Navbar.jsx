import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="logo">
          CINEVAULT
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" className="nav-link">
            Browse
          </NavLink>
          <NavLink to="/analytics" className="nav-link">
            Analytics
          </NavLink>
          <NavLink to="/favourites" className="nav-link">
            Favourites
          </NavLink>
        </nav>
      </div>
    </header>
  );
}