// Site footer with quick contact links, shown on every page.
import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { profile, navigationLinks } from "../data/profile.js";

export default function Footer() {
  const { contact } = profile;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo size={44} />
          <p className="footer-name">{profile.fullName}</p>
          <p className="footer-tagline">{profile.tagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="footer-heading">Explore</h2>
          <ul className="footer-list">
            {navigationLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-heading">Get in touch</h2>
          <ul className="footer-list">
            <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            <li><a href={`tel:${contact.phoneLink}`}>{contact.phone}</a></li>
            <li><a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {currentYear} {profile.fullName}. All rights reserved.</p>
        <p>Built with React.</p>
      </div>
    </footer>
  );
}
