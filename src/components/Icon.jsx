const paths = {
  pause: <><path d="M9 5v14m6-14v14" strokeWidth="2.5"/></>,
  play: <path d="m8 5 11 7-11 7z"/>,
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 17v3h16v-3"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  phone: <><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  cloud: <path d="M7 18a5 5 0 1 1 .6-10 7 7 0 0 1 13.2 3A3.5 3.5 0 0 1 19 18Z"/>,
  code: <><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/></>,
  briefcase: <><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></>,
  grid: <><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></>,
  award: <><circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/></>,
  education: <><path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 4 9 4 12 0v-5m4-2v7"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></>,
  linkedin: <><path d="M5 9v11M5 4v.2M10 20V9m0 5c0-6 9-6 9 0v6"/><circle cx="5" cy="4" r="1"/></>,
  github: <path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.8-1.6 6.8-7.2A5.6 5.6 0 0 0 19.3 4a5.2 5.2 0 0 0-.2-4s-1.3-.4-4.2 1.6a14.8 14.8 0 0 0-7.6 0C4.4-.4 3.1 0 3.1 0a5.2 5.2 0 0 0-.2 4A5.6 5.6 0 0 0 1.4 8.1c0 5.6 3.5 6.8 6.8 7.2A3.5 3.5 0 0 0 7.2 18v4" transform="translate(2 2) scale(.85)"/>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  external: <><path d="M13 4h7v7m0-7L9 15"/><path d="M10 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5"/></>,
  spark: <><path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
};

export default function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
