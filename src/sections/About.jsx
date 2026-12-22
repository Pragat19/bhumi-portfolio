import SectionHeading from '../components/SectionHeading';
import Icon from '../components/Icon';
import { profile } from '../data/portfolio';

export default function About() {
  return <section id="about" className="section"><div className="container about-layout">
    <div><SectionHeading eyebrow="A little about me" title="About Bhumi"/>
      <p className="about-copy">{profile.summary}</p>
      <p className="inline-location"><Icon name="pin" size={18}/> {profile.location}</p>
    </div>
    <div className="about-links"><h3>Find me online</h3>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/> LinkedIn <Icon name="external" size={17}/></a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/> GitHub <Icon name="external" size={17}/></a>
    </div>
  </div></section>;
}
