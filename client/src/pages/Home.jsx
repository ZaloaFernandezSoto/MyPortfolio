// Home page: welcome hero, mission statement, service teaser and call to action.
// Also displays the confirmation message after the contact form is submitted.
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile, services } from "../data/profile.js";

export default function Home() {
  const location = useLocation();

  // The Contact page redirects here with the submitted data in the router state.
  // It is copied into component state so that it can be dismissed by the visitor.
  const [submission, setSubmission] = useState(location.state?.contactSubmission ?? null);

  useEffect(() => {
    // Clear the navigation state so the message does not reappear after a page refresh.
    if (location.state?.contactSubmission) {
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <>
      {submission && (
        <div className="container">
          <div className="confirmation" role="status" aria-live="polite">
            <div>
              <h2>Thank you, {submission.firstName}!</h2>
              <p>
                Your message has been submitted, {submission.firstName} {submission.lastName}. I will reply to{" "}
                <strong>{submission.email}</strong> or call you on <strong>{submission.contactNumber}</strong> as soon as
                possible.
              </p>
            </div>
            <button type="button" className="confirmation-close" onClick={() => setSubmission(null)}>
              Dismiss
            </button>
          </div>
        </div>
      )}

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Welcome to my portfolio</p>
            <h1>
              Hi, I’m {profile.firstName}.<br />
              I build <span className="highlight">smart systems</span> for business.
            </h1>
            <p className="hero-lead">
              {profile.headline}, currently on exchange at Centennial College in Toronto. I specialise in information
              systems and artificial intelligence for companies.
            </p>
            <div className="button-row">
              <Link to="/projects" className="button button-primary">View my projects</Link>
              <Link to="/contact" className="button button-secondary">Contact me</Link>
            </div>
          </div>

          <figure className="hero-portrait">
            <div className="portrait-frame">
              <img src={profile.portraitPath} alt={`Portrait of ${profile.fullName}`} width="900" height="900" />
            </div>
            <figcaption className="portrait-badge">
              <span className="badge-dot" aria-hidden="true" />
              Open to internships
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-mission">
        <div className="container narrow">
          <h2>My mission</h2>
          <p className="mission-statement">{profile.mission}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <h2>How I can help</h2>
            <p>From understanding your information flows to putting AI to work, these are the areas I focus on.</p>
          </div>
          <ul className="teaser-grid">
            {services.map((service) => (
              <li key={service.id} className="teaser-card">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
          <p className="section-link">
            <Link to="/services" className="text-link">See all services →</Link>
          </p>
        </div>
      </section>

      <section className="section cta-band">
        <div className="container cta-inner">
          <h2>Let’s build something useful together</h2>
          <p>Have a project, an internship opportunity or a question? I would love to hear from you.</p>
          <Link to="/contact" className="button button-accent">Get in touch</Link>
        </div>
      </section>
    </>
  );
}
