// Projects page: three highlighted projects with images, role, outcome and links.
import Crud from "../components/Crud.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/profile.js";

export default function Projects() {
  return (
    <>
      <PageHeader
        title="Projects"
        intro="A selection of academic projects where I applied data science, web engineering and software development."
      />
      <section className="section">
        <div className="container project-list">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} isReversed={index % 2 === 1} />
          ))}
        </div>
      </section>
      <Crud resource="projects" heading="Projects from the database" fields={["title", "firstname", "lastname", "email", "completion", "description"]} />
    </>
  );
}
