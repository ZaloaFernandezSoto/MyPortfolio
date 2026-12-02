// Card describing one professional service, with an illustration.
export default function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <img src={service.image} alt={service.imageAlt} loading="lazy" width="800" height="520" />
      <div className="service-body">
        <h2>{service.title}</h2>
        <p>{service.description}</p>
      </div>
    </article>
  );
}
