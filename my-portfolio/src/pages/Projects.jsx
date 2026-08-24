import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section className="page page--projects">
      <p className="eyebrow"></p>
      <h1 className="display">Projects</h1>
      <p className="lede">
        Rendered from a single <code>projects.js</code> array with{' '}
        <code>.map()</code> -- click any card to open its dynamic{' '}
        <code>/projects/:id</code> route.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <Link
            to={`/projects/${project.id}`}
            key={project.id}
            className="project-card"
          >
            <span className="project-card__id">#{String(project.id).padStart(2, '0')}</span>
            <h2 className="project-card__title">{project.title}</h2>
            <p className="project-card__tagline">{project.tagline}</p>
            <span className="project-card__link">View details &rarr;</span>
          </Link>
        ))}
      </div>
    </section>
  );
}