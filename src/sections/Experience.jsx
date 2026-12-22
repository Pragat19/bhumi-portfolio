import SectionHeading from '../components/SectionHeading';
import { experience } from '../data/portfolio';

export default function Experience() {
  return <section id="experience" className="section"><div className="container">
    <SectionHeading eyebrow="Career journey" title="Work experience"/>
    <div className="timeline">{experience.map(job=><article className="timeline-item" key={job.company}>
      <span className="timeline-dot"/>
      <div className="timeline-card"><div className="timeline-top"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
      <ul>{job.points.map(point=><li key={point}>{point}</li>)}</ul></div>
    </article>)}</div>
  </div></section>;
}
