import Icon from './Icon';
import ProjectArt from './ProjectArt';

export default function ProjectCard({ project, onDetails, duplicate = false }) {
  return <article className="project-card">
    <ProjectArt type={project.art} alt={project.imageAlt}/>
    <div className="project-body">
      <span className="card-kicker">{project.type}</span>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <div className="tags">{project.tools.map(tool=><span key={tool}>{tool}</span>)}</div>
      <div className="project-actions">
        <button className="text-button" tabIndex={duplicate ? -1 : undefined} onMouseDown={duplicate ? event=>event.preventDefault() : undefined} onClick={()=>onDetails(project)}>Project details <Icon name="arrow" size={17}/></button>
        {project.link && <a className="text-button" href={project.link} target="_blank" rel="noopener noreferrer"
          tabIndex={duplicate ? -1 : undefined} onMouseDown={duplicate ? event=>event.preventDefault() : undefined}>{project.linkLabel} <Icon name="external" size={16}/></a>}
      </div>
    </div>
  </article>;
}
