export default function PortraitFrame({ name, role }) {
  return <div className="portrait-stage">
    <svg className="portrait-decoration" viewBox="0 0 560 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="portrait-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#8d75d6" opacity=".36"/>
        </pattern>
      </defs>
      <rect width="560" height="440" fill="url(#portrait-dots)"/>
      <g fill="none" stroke="#a38de9" strokeWidth="1.4" opacity=".65">
        <ellipse cx="280" cy="220" rx="242" ry="137" transform="rotate(-23 280 220)"/>
        <ellipse cx="280" cy="220" rx="220" ry="118" transform="rotate(25 280 220)" strokeDasharray="4 7"/>
      </g>
      <g fill="#8062db">
        <path d="m74 91 3 10 10 3-10 3-3 10-3-10-10-3 10-3z"/>
        <path d="m487 310 2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/>
        <circle cx="104" cy="315" r="4"/><circle cx="462" cy="105" r="4"/>
      </g>
    </svg>
    <figure className="portrait-frame">
      <img src="/bhumi-moradiya-portrait.jpg" alt={`Portrait of ${name}`} width="880" height="1140" fetchPriority="high"/>
      <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
    </figure>
  </div>;
}
