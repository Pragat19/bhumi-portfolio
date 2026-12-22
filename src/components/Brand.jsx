import { profile } from '../data/portfolio';

export default function Brand() {
  return <a className="brand" href="#home" aria-label={`${profile.name}, home`}>
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none"><path d="M10 29V11h9c5 0 8 2 8 6 0 2-1 4-4 5 4 0 6 2 6 5 0 4-3 6-9 6H10v-4Zm6-10h3c2 0 3-1 3-3s-1-2-3-2h-3v5Zm0 10h4c3 0 4-1 4-3s-2-3-4-3h-4v6Z" fill="currentColor" transform="translate(0 -2)"/></svg>
    </span>
    <span className="brand-text"><strong>{profile.name}</strong><small>{profile.role}</small></span>
  </a>;
}
