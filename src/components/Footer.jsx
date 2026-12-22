import Brand from './Brand';
import { profile } from '../data/portfolio';

export default function Footer() {
  return <footer className="site-footer"><div className="container footer-inner">
    <Brand /><p>© {new Date().getFullYear()} {profile.name}</p>
    <a href="#home">Back to top ↑</a>
  </div></footer>;
}
