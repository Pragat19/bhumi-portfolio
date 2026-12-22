import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { education } from '../data/portfolio';

export default function Education() {
  return <section id="education" className="section soft-section"><div className="container">
    <SectionHeading eyebrow="Academic background" title="Education"/>
    <div className="education-grid">{education.map(item=><article className="education-card" key={item.degree}>
      <span className="skill-icon"><Icon name="education" size={25}/></span>
      <span className="period">{item.period}</span><h3>{item.degree}</h3><p>{item.school}</p><strong className="result">{item.result}</strong>
    </article>)}</div>
  </div></section>;
}
