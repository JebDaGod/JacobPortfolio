import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import './ProjectDetails.css'

function ProjectDetails() {
  const { id } = useParams()

  const project = projects.find(
    (project) => project.number === id
  )

  if (!project) {
    return (
      <main className="project-details section-container">
        <h1>Project Not Found</h1>
        <Link to="/">Return to Portfolio</Link>
      </main>
    )
  }

  return (
    <main className="project-details section-container">
      <Link to="/#projects" className="back-link">
        ← Back to Projects
      </Link>

      <p className="eyebrow">{project.category}</p>
      <h1>{project.name}</h1>

      {project.image && (
        <img
          className="detail-image"
          src={project.image}
          alt={`${project.name} screenshot`}
        />
      )}

      <p className="detail-description">{project.description}</p>

      <section className="detail-section">
        <h2>Key Features</h2>
        <ul>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="detail-section">
        <h2>Technologies Used</h2>
        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      <div className="detail-links">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer">
            View Live Demo ↗
          </a>
        )}

        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer">
            View GitHub Repository ↗
          </a>
        )}
      </div>
    </main>
  )
}

export default ProjectDetails