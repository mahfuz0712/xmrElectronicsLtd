import { ArrowUpRight, Linkedin, Facebook, Youtube, Mail, MapPin, Phone, MonitorCog, Code2 } from 'lucide-react';
import { company, productGroups } from '../data/siteContent';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Logo light />
            <p>Technology, built forward. Building the devices and systems that connect people, businesses and possibilities.</p>
            <div className="social-links">
              {company.social.facebook && <a href={company.social.facebook} aria-label="Facebook"><Facebook size={17} /></a>}
              {company.social.linkedin && <a href={company.social.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a>}
              {company.social.youtube && <a href={company.social.youtube} aria-label="YouTube"><Youtube size={17} /></a>}
              {!company.social.facebook && !company.social.linkedin && !company.social.youtube && <span className="social-pending">Social links coming soon</span>}
            </div>
          </div>
          <div className="footer-column">
            <h4>Explore</h4>
            <a href="#about">About XMR</a>
            <a href="#story">Our story</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-column">
            <h4>Products</h4>
            {productGroups.map((group) => <a key={group.number} href="#products">{group.title}</a>)}
          </div>
          <div className="footer-column footer-software">
            <h4>Software & Platforms</h4>
            <a href="/muxos"><MonitorCog size={15} /> MUX OS</a>
            <a href="https://xmrlablandingpage.onrender.com/" target="_blank" rel="noreferrer"><Code2 size={15} /> XMR Lab <ArrowUpRight size={13} /></a>
          </div>
          <div className="footer-column footer-contact">
            <h4>Get in touch</h4>
            <span><MapPin size={16} /> {company.address || 'Bangladesh'}</span>
            {company.email && <a href={`mailto:${company.email}`}><Mail size={16} /> {company.email}</a>}
            {company.phone && <a href={`tel:${company.phone}`}><Phone size={16} /> {company.phone}</a>}
            <a className="footer-contact-link" href="#contact">Start a conversation <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} XMR Electronics LTD. All rights reserved.</span>
          <span>Designed for what’s next.</span>
        </div>
      </div>
    </footer>
  );
}
