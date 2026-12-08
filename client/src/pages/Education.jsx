// Education page: academic timeline plus relevant practical experience.
import Crud from "../components/Crud.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { education, experience } from "../data/profile.js";

export default function Education() {
  return (
    <>
      <PageHeader
        title="Education"
        intro="My academic path, from health sciences to computer engineering, data science and an international exchange."
      />

      <section className="section">
        <div className="container narrow">
          <ol className="timeline">
            {education.map((entry) => (
              <li key={entry.id} className="timeline-item">
                <p className="timeline-period">{entry.period}</p>
                <h2>{entry.degree}</h2>
                <p className="timeline-institution">
                  {entry.institution} · {entry.place}
                </p>
                <ul className="timeline-details">
                  {entry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <h2>Relevant experience</h2>
            <p>Hands-on training and academic projects that complement my degree.</p>
          </div>
          <ul className="experience-grid">
            {experience.map((item) => (
              <li key={item.id} className="experience-card">
                <p className="timeline-period">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="experience-context">{item.context}</p>
                <p>{item.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Crud resource="qualifications" heading="Qualifications from the database" fields={["title", "firstname", "lastname", "email", "completion", "description"]} />
    </>
  );
}
