export default function ProjectArt({ type, alt }) {
  return <img className="project-art" src={`/project-art/${type}.svg`} alt={alt} width="400" height="220" loading="lazy"/>;
}
