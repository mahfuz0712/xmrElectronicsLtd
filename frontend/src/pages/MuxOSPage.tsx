import { ArrowLeft, ArrowUpRight, Code2, Cpu, Layers3, ShieldCheck, Terminal, MonitorCog } from 'lucide-react';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const features = [
  { icon: Layers3, title: 'A clean foundation', text: 'Built on Debian foundations, with an emphasis on a focused system rather than unnecessary bundled software.' },
  { icon: MonitorCog, title: 'A distinct desktop experience', text: 'A carefully considered interface with a dark visual language, clear controls and a consistent XMR identity.' },
  { icon: Terminal, title: 'Room to make it yours', text: 'A Linux environment intended to stay flexible, so users can choose the tools and applications they actually need.' },
  { icon: Cpu, title: 'System-level engineering', text: 'An ongoing effort exploring the operating system stack, hardware support and system integration.' },
  { icon: ShieldCheck, title: 'Recovery and maintenance', text: 'A dedicated direction for system recovery, troubleshooting and practical maintenance workflows.' },
  { icon: Code2, title: 'Part of the XMR software ecosystem', text: 'MUX OS sits alongside XMR Lab as part of XMR Electronics’ broader interest in software and engineering.' },
];

export default function MuxOSPage() {
  return (
    <div className="muxos-page">
      <header className="muxos-page-header">
        <div className="container">
          <Logo light />
          <a className="muxos-back" href="/"><ArrowLeft size={16} /> Back to XMR Electronics</a>
        </div>
      </header>
      <main>
        <section className="muxos-hero">
          <div className="container muxos-hero-content">
            <div className="muxos-eyebrow">XMR SOFTWARE / OPERATING SYSTEM PROJECT</div>
            <h1 className="muxos-title">MUX<span>OS</span></h1>
            <p className="muxos-lead">A Linux operating system project from XMR, built around a clean Debian foundation, a distinctive desktop experience and the freedom to shape your own computing environment.</p>
            <div className="muxos-cta">
              <a className="button button-primary" href="https://github.com/mahfuz0712/muxOSForPC" target="_blank" rel="noreferrer">Explore the OS project <ArrowUpRight size={16} /></a>
              <a className="text-link" href="https://xmrlablandingpage.onrender.com/" target="_blank" rel="noreferrer">Discover XMR Lab <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
        <section className="muxos-section" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>01 / ABOUT MUX OS</span><i /></div>
            <h2>An operating system with<br /><em>purpose and personality.</em></h2>
            <p>MUX OS is an XMR software initiative exploring a custom Linux desktop operating system. Its direction is to combine the flexibility of a Debian-based system with a distinctive interface, a focused software selection and practical system tools. The project is evolving, and this page will grow as its features and releases are confirmed.</p>
          </div>
        </section>
        <section className="muxos-section" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>02 / PROJECT DIRECTION</span><i /></div>
            <div className="muxos-feature-grid">
              {features.map(({ icon: Icon, title, text }) => <article className="muxos-feature" key={title} data-scroll-reveal><Icon size={25} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>)}
            </div>
          </div>
        </section>
        <section className="muxos-section" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>03 / EXPLORE THE ECOSYSTEM</span><i /></div>
            <h2>Software is part of<br /><em>the XMR vision.</em></h2>
            <p>From operating-system experiments to software projects, XMR is interested in the systems and tools that make technology more useful.</p>
            <div className="muxos-cta">
              <a className="button button-primary" href="https://github.com/mahfuz0712/muxOSForPC" target="_blank" rel="noreferrer">MUX OS project repository <ArrowUpRight size={16} /></a>
              <a className="text-link" href="https://xmrlablandingpage.onrender.com/" target="_blank" rel="noreferrer">XMR Lab website <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
