// About Me page: personal introduction, portrait, resume download, languages and skills.
import PageHeader from "../components/PageHeader.jsx";
import { profile } from "../data/profile.js";

export default function About() {
  return (
    <>
      <PageHeader
        title="About Me"
        intro="A bit about who I am, what I study and the skills I bring to a team."
      />

      <section className="section">
        <div className="container about-grid">
          <aside className="about-side">
            <img
              className="about-portrait"
              src={profile.portraitPath}
              alt={`Portrait of ${profile.fullName}`}
              width="900"
              height="900"
            />
            <h2 className="about-name">{profile.fullName}</h2>
            <p className="about-role">{profile.headline}</p>
            <a
              className="button button-primary button-block"
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
            >
              View my resume (PDF)
            </a>
            <a className="button button-secondary button-block" href={profile.resumePath} download>
              Download resume
            </a>
          </aside>

          <div className="about-main">
            <h2>Hello, I’m {profile.firstName}</h2>
            {profile.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              I recently deployed this portfolio to the cloud as a full stack application with automated testing and continuous deployment.
            </p>

            <h3>Languages</h3>
            <ul className="language-list">
              {profile.languages.map((language) => (
                <li key={language.name}>
                  <strong>{language.name}</strong>
                  <span>{language.level}</span>
                </li>
              ))}
            </ul>

            <h3>Skills</h3>
            <div className="skills-grid">
              {Object.entries(profile.skills).map(([groupName, items]) => (
                <div key={groupName} className="skill-group">
                  <h4>{groupName}</h4>
                  <ul className="tag-list">
                    {items.map((item) => (
                      <li key={item} className="tag">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
