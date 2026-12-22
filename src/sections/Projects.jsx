import { useLayoutEffect, useRef, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import ProjectDetailsDialog from '../components/ProjectDetailsDialog';
import Icon from '../components/Icon';
import useInfiniteGallery from '../hooks/useInfiniteGallery';
import { projects } from '../data/portfolio';
import '../styles/project-gallery.css';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const { trackRef, events, scroll, paused, setPaused, reducedMotion } = useInfiniteGallery(Boolean(selected));

  useLayoutEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return <section id="projects" className="section projects-section"><div className="container">
    <div className="gallery-heading">
      <SectionHeading eyebrow="Selected work" title="Featured projects" description="Explore mobile applications built for commerce, operations, and everyday business workflows."/>
      <div className="gallery-controls" aria-label="Project gallery controls">
        <button type="button" aria-label="Previous projects" aria-controls="project-track" onClick={()=>scroll(-1)}><Icon name="arrow" className="reverse-arrow"/></button>
        <button type="button" aria-label={paused || reducedMotion ? 'Play auto-scroll' : 'Pause auto-scroll'} aria-controls="project-track"
          disabled={reducedMotion} onClick={()=>setPaused(!paused)}><Icon name={paused || reducedMotion ? 'play' : 'pause'}/></button>
        <button type="button" aria-label="Next projects" aria-controls="project-track" onClick={()=>scroll(1)}><Icon name="arrow"/></button>
      </div>
    </div>
    <div id="project-track" className="project-track" ref={trackRef} role="region" aria-label="Scrollable project gallery" tabIndex={0} {...events}>
      {[0, 1, 2].flatMap(cycle => projects.map((project, index) =>
        <div className="project-slide" key={`${cycle}-${project.name}`} data-cycle={index === 0 ? cycle : undefined} aria-hidden={cycle !== 1 ? true : undefined}>
          <ProjectCard project={project} duplicate={cycle !== 1} onDetails={setSelected}/>
        </div>
      ))}
    </div>
    <p className="gallery-hint">{reducedMotion ? 'Auto-scroll is off for reduced motion.' : 'Projects scroll automatically. Hover or focus to pause, or use the controls.'}</p>
    <ProjectDetailsDialog project={selected} dialogRef={dialog} onClose={()=>setSelected(null)}/>
  </div></section>;
}
