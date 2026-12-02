// Card displaying a single project: image, description, role, outcome and tech stack.
export default function ProjectCard({ project, isReversed }) {
  return (
    <article className={`project-card ${isReversed ? "is-reversed" : ""}`}>
      <div className="project-media" style={{ backgroundColor: project.imageBackground }}>
        <img src={project.image} alt={project.imageAlt} loading="lazy" width="1200" height="800" />
      </div>

      <div className="project-body">
        <p className="project-subtitle">{project.subtitle}</p>
        <h2>{project.title}</h2>
        <p>{project.description}</p>

        <dl className="project-facts">
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Outcome</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>

        <ul className="tag-list" aria-label={`Technologies used in ${project.title}`}>
          {project.technologies.map((technology) => (
            <li key={technology} className="tag">{technology}</li>
          ))}
        </ul>

        <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
          View repository on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}
