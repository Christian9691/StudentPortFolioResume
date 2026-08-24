import { useParams, Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();

  const project = projects.find((p) => p.id === Number(id));

  if (!project) {
    return (
      <section className="page page--project-detail">
        <p className="eyebrow"></p>
        <h1 className="display">Project not found</h1>
        <p className="lede">
          There's no project matching id "{id}". It may have been removed, or
          the link might be mistyped.
        </p>
        <Link to="/projects" className="btn btn--primary">
          &larr; Back to all projects
        </Link>
      </section>
    );
  }

  return (
    <section className="page page--project-detail">
      <p className="eyebrow"></p>
      <h1 className="display">{project.title}</h1>
      <p className="lede">{project.tagline}</p>

      <p className="body-text">{project.description}</p>

      <div className="tag-list tag-list--tech">
        {project.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>

    <div className="cta-row">
   <a
    href={project.link}
    target="_blank"
    rel="noopener noreferrer"
    className="btn btn--primary"
  >
    View repository
  </a>
        <Link to="/projects" className="btn btn--ghost">
          &larr; Back to all projects
        </Link>
      </div>
    </section>
  );
}