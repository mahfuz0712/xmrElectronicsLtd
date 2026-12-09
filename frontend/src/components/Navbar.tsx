import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Products', '/products'],
  ['Technology', '/technology'],
  ['Software', '/software'],
  ['Leadership', '/leadership'],
  ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav container">
        <Logo />
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-mobile-cta" href="/contact" onClick={() => setOpen(false)}>
            Get in touch <ArrowUpRight size={15} />
          </a>
        </div>
        <a className="nav-cta" href="/contact">Let’s talk <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
