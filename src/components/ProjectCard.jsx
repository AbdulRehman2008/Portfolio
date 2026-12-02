import { ArrowUpRight } from './Icon'
import ProjectArtwork from './ProjectArtwork'

function ProjectLink({ href, children }) {
  if (!href) return null
  return (
    <a className="project-link" href={href} target="_blank" rel="noreferrer">
      {children}<ArrowUpRight className="link-icon" />
    </a>
  )
}

export default function ProjectCard({ project }) {
  return (
    <article className={`project-card project-${project.kind}`}>
      <div className="project-art-wrap">
        <ProjectArtwork kind={project.kind} />
        <span className="project-number">{project.number} / 04</span>
      </div>
      <div className="project-content">
        <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {(project.live || project.source) && (
          <div className="project-links">
            <ProjectLink href={project.live}>Live site</ProjectLink>
            <ProjectLink href={project.source}>Source code</ProjectLink>
          </div>
        )}
      </div>
    </article>
  )
}
