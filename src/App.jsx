import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Education from './sections/Education';
import About from './sections/About';
import Contact from './sections/Contact';
import './styles/sections.css';

export default function App() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Education />
      <About />
      <Contact />
    </main>
    <Footer />
  </>;
}
