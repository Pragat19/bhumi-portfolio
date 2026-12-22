import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  return <section id="skills" className="section soft-section"><div className="container">
    <SectionHeading eyebrow="Technical toolkit" title="Skills & expertise" description="The tools and practices I use to build dependable cross-platform applications."/>
    <div className="skills-grid">{skillGroups.map(group=><article className="skill-card" key={group.title}>
      <span className="skill-icon"><Icon name={group.icon} size={24}/></span><h3>{group.title}</h3>
      <div className="tags">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div>
    </article>)}</div>
  </div></section>;
}
