import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Palette } from 'lucide-react';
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

const themes = [
  { value: 'xmr', label: 'XMR Gold' },
  { value: 'neon-green', label: 'Neon Green' },
  { value: 'neon-orange', label: 'Neon Orange' },
  { value: 'neon-yellow', label: 'Neon Yellow' },
  { value: 'neon-blue', label: 'Neon Blue' },
  { value: 'neon-red', label: 'Neon Red' },
];

function getInitialTheme() {
  if (typeof window === 'undefined') return 'xmr';
  const saved = window.localStorage.getItem('xmr-theme');
  return themes.some((theme) => theme.value === saved) ? saved! : 'xmr';
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('xmr-theme', theme);
  }, [theme]);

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
        <label className="nav-theme-control" aria-label="Choose website theme">
          <Palette size={15} aria-hidden="true" />
          <select value={theme} onChange={(event) => setTheme(event.target.value)} aria-label="Website color theme">
            {themes.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
        <a className="nav-cta" href="/contact">Let’s talk <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
    </header>
  );
}
