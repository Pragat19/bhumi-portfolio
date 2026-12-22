import Icon from './Icon';

export default function ProjectDetailsDialog({ project, dialogRef, onClose }) {
  return <dialog className="project-dialog" ref={dialogRef} aria-labelledby="project-dialog-title"
    onClose={onClose}
    onClick={event=>{ if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
    {project && <div className="dialog-content">
      <button className="dialog-close" aria-label="Close project details" onClick={()=>dialogRef.current?.close()}><Icon name="close"/></button>
      <span className="card-kicker">{project.type}</span>
      <h2 id="project-dialog-title">{project.name}</h2>
      {project.subtitle && <p className="dialog-subtitle">{project.subtitle}</p>}
      <p>{project.description}</p>
      <h3>Project highlights</h3>
      <ul>{project.highlights.map(point=><li key={point}>{point}</li>)}</ul>
      <div className="tags">{project.tools.map(tool=><span key={tool}>{tool}</span>)}</div>
      {project.link && <a className="text-button" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <Icon name="external" size={16}/></a>}
    </div>}
  </dialog>;
}
