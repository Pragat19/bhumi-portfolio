import { useEffect, useState } from 'react';
import Brand from './Brand';
import Icon from './Icon';

const links = [['Home', 'home'], ['Projects', 'projects'], ['Skills', 'skills'], ['Experience', 'experience'], ['Education', 'education'], ['About', 'about']];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const update = () => {
      const offset = window.scrollY + 140;
      const current = [...links, ['Contact', 'contact']].filter(([, id]) => {
        const el = document.getElementById(id);
        return el && el.offsetTop <= offset;
      }).at(-1);
      setActive(current?.[1] || 'home');
    };
    const escape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('keydown', escape);
    update();
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('keydown', escape); };
  }, []);
  return <header className="site-header">
    <div className="header-inner container">
      <div onClick={() => setOpen(false)}><Brand /></div>
      <nav className={`navigation ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, id]) => <a key={id} className={active === id ? 'active' : ''} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        <a className="mobile-contact" href="#contact" onClick={() => setOpen(false)}>Contact me <Icon name="arrow" size={16}/></a>
      </nav>
      <a className="button button-small header-contact" href="#contact">Contact me <Icon name="arrow" size={16}/></a>
      <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={24}/></button>
    </div>
  </header>;
}
