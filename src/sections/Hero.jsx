import Icon from '../components/Icon';
import PortraitFrame from '../components/PortraitFrame';
import { profile, projects } from '../data/portfolio';
import '../styles/portrait.css';

export default function Hero() {
  return <section id="home" className="hero">
    <div className="container">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-label"><span className="label-dot"/>{profile.role}</div>
          <h1>Hi, I’m Bhumi<br/><span>Moradiya.</span></h1>
          <p className="hero-description">I build responsive, high-performing mobile applications with Flutter and Dart, bringing thoughtful interfaces and reliable integrations together.</p>
          <div className="hero-actions">
            <a className="button" href="#projects">Explore projects <Icon name="arrow" size={19}/></a>
            <a className="button button-outline" href="/Bhumi-Moradiya-Resume.pdf" download><Icon name="download" size={18}/> Download résumé</a>
          </div>
          <div className="hero-location"><Icon name="pin" size={17}/> {profile.location}</div>
        </div>
        <PortraitFrame name={profile.name} role={profile.role}/>
      </div>
      <div className="hero-stats">
        <div className="stat"><span className="stat-icon"><Icon name="briefcase" size={23}/></span><span><strong>2 years</strong><small>Professional experience</small></span></div>
        <div className="stat"><span className="stat-icon"><Icon name="grid" size={23}/></span><span><strong>{projects.length} projects</strong><small>Featured applications</small></span></div>
        <div className="stat"><span className="stat-icon"><Icon name="code" size={23}/></span><span><strong>Flutter & Dart</strong><small>Core development stack</small></span></div>
      </div>
    </div>
  </section>;
}
