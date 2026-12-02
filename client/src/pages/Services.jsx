// Services page: the professional services offered, shown as illustrated cards.
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";
import ServiceCard from "../components/ServiceCard.jsx";
import { services } from "../data/profile.js";

export default function Services() {
  return (
    <>
      <PageHeader
        title="Services"
        intro="As an information systems consultant and AI specialist, I help companies make better use of their data and technology."
      />
      <section className="section">
        <div className="container">
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="cta-inline">
            <p>Interested in working together?</p>
            <Link to="/contact" className="button button-primary">Contact me</Link>
          </div>
        </div>
      </section>
    </>
  );
}
