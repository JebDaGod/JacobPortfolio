
import './App.css'

import { projects } from './data/projects'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ProjectDetails from './components/ProjectDetails'

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'HTML', 'CSS', 'React Router'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'Sequelize'],
  },
  {
    title: 'Databases & Testing',
    skills: ['SQLite', 'Firebase', 'Vitest', 'Jest', 'Supertest'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Vercel', 'Vite'],
  },
]

function PortfolioHome() {
  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="brand">
          JS<span>.</span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <p className="eyebrow">SOFTWARE DEVELOPMENT PORTFOLIO</p>

          <h1>
            Hello, I'm <span>Jacob.</span>
            <br />
            I build things with code.
          </h1>

          <p className="hero-description">
            I'm a developing software professional interested in building
            practical applications, learning new technologies, and solving
            problems through programming.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button primary-button">
              View My Projects
            </a>
            <a href="#contact" className="button secondary-button">
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              download="Jacob-Summers-Resume.pdf"
              className="button secondary-button"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-divider">
            <span>REACT</span>
            <span>JAVASCRIPT</span>
            <span>WEB DEVELOPMENT</span>
          </div>
        </section>

        <section className="section-container about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">INTRODUCTION</p>
            <h2>About Me</h2>
          </div>

          <div className="about-content">
            <p>
              I'm a software development student focused on building my skills
              in frontend and backend development. I enjoy working with
              technology and turning ideas into functional applications.
            </p>

            <p>
              Through my coursework and personal projects, I've gained
              experience with React, JavaScript, APIs, databases, and
              application testing. I enjoy learning how different parts of an
              application work together and finding solutions to development
              challenges.
            </p>

            <p>
              I'm continuing to expand my technical experience through
              hands-on projects and practical problem-solving.
            </p>
          </div>
        </section>

        <section className="section-container skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>Technical Skills</h2>
            <p className="section-description">
              Technologies and tools I've worked with through coursework and
              development projects.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section-container projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>My Projects</h2>
            <p className="section-description">
              A selection of projects that demonstrate my development
              experience and technical interests.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.featured ? 'featured-project' : ''
                  }`}
                key={project.number}
              >
                <div className="project-image">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.name} website screenshot`}
                    />
                  ) : (
                    <div className="project-image-placeholder">
                      <span>{project.category}</span>
                      <strong>{project.name}</strong>
                      <small>Project Preview</small>
                    </div>
                  )}
                </div>

                <div className="project-content">
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-category">
                      {project.category}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-features">
                    <h4>Key Features</h4>
                    <ul>
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo ↗
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub ↗
                      </a>
                    )}

                    <Link to={`/projects/${project.number}`}>
                      View Details →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-container contact-section" id="contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's Connect.</h2>
          <p>
            I'm interested in connecting with other developers and exploring
            opportunities to continue growing in software development.
          </p>

          <div className="contact-links">
            <a
              href="https://github.com/JebDaGod"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a href="mailto:jacobsumms06@gmail.com">
              Email Me ↗
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Jacob Summers</p>
        <a href="#home">Back to Top ↑</a>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
