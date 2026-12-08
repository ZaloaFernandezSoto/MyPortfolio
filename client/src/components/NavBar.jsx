// Sticky navigation bar with the logo, the six page links and a mobile menu toggle.
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../auth.jsx";
import Logo from "./Logo.jsx";
import { navigationLinks, profile } from "../data/profile.js";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, signout } = useAuth();
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={closeMenu} aria-label={`${profile.fullName}, home`}>
          <Logo />
          <span className="brand-text">{profile.fullName}</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls="primary-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
          <span className="menu-toggle-bars" aria-hidden="true" />
        </button>

        <ul id="primary-menu" className={`nav-links ${isMenuOpen ? "is-open" : ""}`}>
          {navigationLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) => (isActive ? "nav-link is-active" : "nav-link")}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          {user ? (
            <>
              <li><NavLink to="/messages" className="nav-link" onClick={closeMenu}>Messages</NavLink></li>
              <li><button type="button" className="nav-link nav-button" onClick={signout}>Sign out ({user.role})</button></li>
            </>
          ) : (
            <li><NavLink to="/signin" className="nav-link" onClick={closeMenu}>Sign in</NavLink></li>
          )}
        </ul>
      </nav>
    </header>
  );
}
