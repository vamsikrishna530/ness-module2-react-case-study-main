import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="brand">
          Tripify
        </NavLink>
        <nav aria-label="Main navigation" className="site-nav">
          <NavLink to="/" end className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
            Home
          </NavLink>
          <NavLink to="/plan" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
            Plan Trip
          </NavLink>
          <NavLink to="/trips" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
            My Trips
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
