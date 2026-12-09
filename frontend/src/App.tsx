import { useEffect, useState, type FormEvent } from 'react';
import HeroScene from './components/HeroScene';
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowLeft, Cpu, CircuitBoard, Smartphone,
  Network, House, Zap, Globe2, ShieldCheck, Send, CheckCircle2,
  Factory, Lightbulb, Boxes, ChevronRight, Code2, ExternalLink, MonitorCog
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MuxOSPage from './components/MuxOSPage';
import { company, productGroups, capabilities } from './data/siteContent';
import { submitInquiry } from './lib/api';

const iconMap = {
  cpu: Cpu,
  circuit: CircuitBoard,
  mobile: Smartphone,
  network: Network,
  home: House,
  zap: Zap,
};

const leadershipProfiles = [
  { id: 'adrian-cole', name: 'Adrian Cole', role: 'Founder & Chairman', region: 'Global Strategy', division: 'Office of the Chairman', bio: 'Sets the long-term direction and guides the company’s mission, values and strategic priorities.', image: 'https://randomuser.me/api/portraits/men/32.jpg', code: 'XMR / 001', expertise: ['Corporate strategy', 'Business leadership', 'Governance'], responsibilities: ['Defines long-term corporate direction', 'Chairs board-level strategy discussions', 'Guides company mission and governance'] },
  { id: 'mohammad-mahfuz-rahman', name: 'Mohammad Mahfuz Rahman', role: 'Chief Executive Officer', region: 'Executive Office', division: 'Executive Management', bio: 'Leads company operations, business growth and the execution of XMR’s corporate strategy.', image: 'https://github.com/mahfuz0712.png?size=1200', code: 'XMR / 002', expertise: ['Executive leadership', 'Operations', 'Business development'], responsibilities: ['Leads day-to-day company management', 'Coordinates executive leadership', 'Executes board-approved strategy'] },
  { id: 'ethan-brooks', name: 'Ethan Brooks', role: 'Chief Technology Officer', region: 'Technology & R&D', division: 'Technology Office', bio: 'Oversees engineering, product development, software platforms and technology architecture.', image: 'https://randomuser.me/api/portraits/men/46.jpg', code: 'XMR / 003', expertise: ['Product engineering', 'Software platforms', 'Research & development'], responsibilities: ['Sets technical direction and architecture', 'Oversees engineering and R&D', 'Guides product technology decisions'] },
  { id: 'farhan-ahmed', name: 'Farhan Ahmed', role: 'Country Manager — Bangladesh', region: 'Bangladesh Operations', division: 'Country Management', bio: 'Coordinates local operations, partnerships, market development and regional execution.', image: 'https://randomuser.me/api/portraits/men/75.jpg', code: 'XMR / 004', expertise: ['Market development', 'Partnerships', 'Regional operations'], responsibilities: ['Coordinates Bangladesh operations', 'Develops local business partnerships', 'Supports regional market execution'] },
  { id: 'olivia-bennett', name: 'Olivia Bennett', role: 'Director of Operations', region: 'Operations & Supply Chain', division: 'Operations Directorate', bio: 'Works across delivery, operational planning, quality processes and organizational efficiency.', image: 'https://randomuser.me/api/portraits/women/68.jpg', code: 'XMR / 005', expertise: ['Operations planning', 'Supply chain', 'Quality systems'], responsibilities: ['Oversees operational planning', 'Coordinates delivery and supply chain processes', 'Improves quality and efficiency'] },
  { id: 'daniel-kim', name: 'Daniel Kim', role: 'Board Director', region: 'Board of Directors', division: 'Board Secretariat', bio: 'Contributes independent perspective, governance oversight and guidance on sustainable growth.', image: 'https://randomuser.me/api/portraits/men/11.jpg', code: 'XMR / 006', expertise: ['Corporate governance', 'Risk oversight', 'Strategic review'], responsibilities: ['Contributes to board oversight', 'Reviews strategic priorities and risk', 'Supports accountable governance'] },
];

function LeadershipProfilePage({ person }: { person: typeof leadershipProfiles[number] }) {
  return (
    <>
      <Navbar />
      <main className="profile-database-page">
        <div className="profile-console container">
          <header className="profile-console-header">
            <a href="/#leadership" className="profile-console-brand">XMR <span>PERSONNEL SYSTEM</span></a>
            <h1>Profile Database</h1>
            <div className="profile-console-state"><i /> SECURE CONNECTION</div>
          </header>
          <div className="profile-console-toolbar">
            <a href="/#leadership"><ArrowLeft size={14} /> DIRECTORY</a>
            <span>PERSONNEL RECORD <b>/</b> {person.code}</span>
            <span className="profile-console-classification">INTERNAL · DEMO DATA</span>
          </div>
          <div className="profile-console-main">
            <section className="profile-console-portrait">
              <img src={person.image} alt={person.name} />
              <div className="profile-console-photo-label"><span>IDENTITY RECORD</span><strong>{person.code}</strong></div>
              <div className="profile-console-photo-corner">XMR / IDENTITY ARCHIVE</div>
            </section>
            <section className="profile-console-data">
              <div className="profile-console-person">
                <div><span className="profile-console-kicker">SUBJECT IDENTIFICATION</span><h2>{person.name}</h2><p>{person.role}</p></div>
                <span className="profile-console-avatar">XMR</span>
              </div>
              <section className="profile-console-panel">
                <div className="profile-console-panel-title"><span>ASSETS</span><span>01 ATTACHMENT</span></div>
                <div className="profile-console-asset"><span className="profile-console-file">IMG</span><div><strong>{person.name.toLowerCase().replaceAll(' ', '_')}_portrait.jpg</strong><small>IDENTITY IMAGE · PROFILE ARCHIVE</small></div><span className="profile-console-file-state">VERIFIED</span></div>
              </section>
              <section className="profile-console-panel">
                <div className="profile-console-panel-title"><span>INFORMATION</span><span>GENERAL</span></div>
                <div className="profile-console-info">
                  <div><span>FULL NAME</span><strong>{person.name}</strong></div>
                  <div><span>DESIGNATION</span><strong>{person.role}</strong></div>
                  <div><span>DIVISION</span><strong>{person.division}</strong></div>
                  <div><span>REGION / OFFICE</span><strong>{person.region}</strong></div>
                  <div><span>RECORD ID</span><strong>{person.code}</strong></div>
                  <div><span>STATUS</span><strong className="profile-console-live">DEMO PROFILE</strong></div>
                </div>
              </section>
              <section className="profile-console-panel">
                <div className="profile-console-panel-title"><span>PROFILE</span><span>03 SECTIONS</span></div>
                <div className="profile-console-profile">
                  <div><span>BIOGRAPHY</span><p>{person.bio}</p></div>
                  <div><span>AREAS OF EXPERTISE</span><p>{person.expertise.join('  /  ')}</p></div>
                  <div><span>RESPONSIBILITIES</span><ul>{person.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </div>
              </section>
            </section>
          </div>
          <nav className="profile-console-dock" aria-label="Profile navigation">
            <a href="/#leadership"><ArrowLeft size={17}/><span>DIRECTORY</span></a>
            <a href="#profile-information"><span className="profile-dock-symbol">▤</span><span>INFORMATION</span></a>
            <a href="#profile-assets"><span className="profile-dock-symbol">▣</span><span>ASSETS</span></a>
            <a href="#profile-biography"><span className="profile-dock-symbol">▦</span><span>PROFILE</span></a>
            <a href="/#leadership"><span className="profile-dock-symbol">⌕</span><span>SEARCH</span></a>
          </nav>
          <footer className="profile-console-footer"><span>XMR ELECTRONICS LTD © PERSONNEL DATABASE</span><span>FICTIONAL DEMONSTRATION PROFILE — NOT A VERIFIED APPOINTMENT</span></footer>
        </div>
      </main>
      <Footer />
    </>
  );
}

function App() {
  const isMuxOSPage = window.location.pathname.replace(/\/+$/, '') === '/muxos';
  const profileSlug = window.location.pathname.match(/^\/leadership\/([^/]+)\/?$/)?.[1];
  const activeProfile = leadershipProfiles.find((person) => person.id === profileSlug);
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [isMuxOSPage]);
  const [form, setForm] = useState({ name: '', email: '', company: '', subject: 'General inquiry', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await submitInquiry(form);
      setStatus('success');
      setForm({ name: '', email: '', company: '', subject: 'General inquiry', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  }

  if (activeProfile) return <LeadershipProfilePage person={activeProfile} />;
  if (isMuxOSPage) return <MuxOSPage />;
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" id="home">
          <div className="hero-grid" />
          <div className="hero-glow" />
          <div className="container hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> BANGLADESH · ELECTRONICS MANUFACTURING</div>
            <h1>Engineering the<br /><span>everyday future.</span></h1>
            <p className="hero-description">{company.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#products">Explore our products <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#about">Discover XMR <ArrowRight size={16} /></a>
            </div>
            <div className="hero-meta">
              <div><strong>01</strong><span>Technology<br />for everyone</span></div>
              <div><strong>02</strong><span>Designed around<br />real needs</span></div>
              <div><strong>03</strong><span>Built with<br />purpose</span></div>
            </div>
          </div>
          <HeroScene />
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE <ArrowDown size={14} /></a>
        </section>

        <section className="intro-section section-pad" id="about" data-scroll-reveal>
          <div className="container intro-grid">
            <div className="section-kicker"><span>01 / WHO WE ARE</span><i /></div>
            <div className="intro-copy">
              <p className="overline">A technology company with a broad vision</p>
              <h2>From the smallest component to the <em>connected world.</em></h2>
              <div className="intro-bottom">
                <p>XMR Electronics LTD is a Bangladesh-based electronics manufacturing company with a vision spanning personal technology, computing, components, networking and home electronics.</p>
                <p>Our ambition is to make useful technology more accessible through thoughtful products, dependable engineering and a long-term commitment to progress.</p>
              </div>
              <a className="inline-link" href="#story">More about our story <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="products" data-scroll-reveal>
          <div className="container">
            <div className="section-heading">
              <div><div className="section-kicker"><span>02 / WHAT WE MAKE</span><i /></div><p className="overline">A world of electronics</p><h2>One ecosystem.<br /><em>Many possibilities.</em></h2></div>
              <p className="section-side-copy">A broad product vision across the technologies people use at home, at work and everywhere in between.</p>
            </div>
            <div className="product-grid">
              {productGroups.map((group) => {
                const Icon = iconMap[group.icon as keyof typeof iconMap];
                return (
                  <article className="product-card" key={group.number} data-scroll-reveal>
                    <div className="product-card-top"><span>{group.number} / 06</span><Icon size={25} strokeWidth={1.5} /></div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                    <div className="product-tags">{group.products.map((item) => <span key={item}>{item}</span>)}</div>
                    <a href="#contact" className="card-arrow" aria-label={`Ask about ${group.title}`}><ArrowUpRight size={18} /></a>
                  </article>
                );
              })}
            </div>
            <p className="product-note">Product categories represent XMR’s stated manufacturing scope. Specific models and availability will be announced as products are introduced.</p>
          </div>
        </section>

        <section className="capabilities-section section-pad" id="capabilities" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>03 / HOW WE WORK</span><i /></div>
            <div className="capabilities-layout">
              <div className="capabilities-heading"><p className="overline">Beyond the product</p><h2>Built on ideas.<br /><em>Driven by engineering.</em></h2><p>Technology is more than hardware. It is the thinking, process and partnerships behind every useful product.</p><a href="#contact" className="inline-link">Discuss a partnership <ArrowUpRight size={16} /></a></div>
              <div className="capability-list">
                {capabilities.map((item) => <div className="capability-item" key={item.index} data-scroll-reveal><span>{item.index}</span><div><h3>{item.title}</h3><p>{item.description}</p></div><ChevronRight size={19} /></div>)}
              </div>
            </div>
            <div className="principles-strip">
              <div><Lightbulb /><span>Purposeful innovation</span></div>
              <div><ShieldCheck /><span>Quality mindset</span></div>
              <div><Boxes /><span>Connected ecosystem</span></div>
              <div><Globe2 /><span>Made for the world</span></div>
            </div>
          </div>
        </section>

        
        <section className="software-section section-pad" id="software" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>04 / SOFTWARE & PLATFORMS</span><i /></div>
            <div className="software-heading">
              <div><p className="overline">Beyond hardware</p><h2>We build the<br /><em>software behind it.</em></h2></div>
              <p className="section-side-copy">XMR’s work also extends into software, operating systems and developer-focused technology. Explore the platforms in our growing software ecosystem.</p>
            </div>
            <div className="software-grid">
              <article className="software-card muxos-card">
                <div className="software-card-top"><span>01 / OPERATING SYSTEM</span><MonitorCog size={25} /></div>
                <div className="software-mark">MUX<span>OS</span></div>
                <h3>A Linux experience shaped by XMR.</h3>
                <p>MUX OS is XMR’s Debian-based operating system project, focused on a clean foundation, a purposeful desktop experience and room to make the system your own.</p>
                <a className="software-link" href="/muxos">Explore MUX OS <ArrowUpRight size={17} /></a>
              </article>
              <article className="software-card xmrlab-card">
                <div className="software-card-top"><span>02 / SOFTWARE & ENGINEERING</span><Code2 size={25} /></div>
                <div className="software-mark">XMR<span>LAB</span></div>
                <h3>Experiments, tools and software.</h3>
                <p>XMR Lab is part of the software side of the XMR ecosystem. Visit its website to explore the project and its work.</p>
                <a className="software-link" href="https://xmrlablandingpage.onrender.com/" target="_blank" rel="noreferrer">Visit XMR Lab <ExternalLink size={16} /></a>
              </article>
            </div>
          </div>
        </section>
        <section className="story-section section-pad" id="story" data-scroll-reveal>
          <div className="container story-grid">
            <div className="story-visual">
              <div className="story-visual-inner"><Factory size={56} strokeWidth={1} /><span>THE XMR STORY</span><strong>BUILDING<br />WHAT'S NEXT.</strong><small>BANGLADESH · {company.founded.toUpperCase()}</small></div>
              <div className="story-index">XMR / STORY / 001</div>
            </div>
            <div className="story-copy">
              <div className="section-kicker"><span>04 / OUR STORY</span><i /></div>
              <p className="overline">A journey in the making</p>
              <h2>Rooted here.<br /><em>Looking ahead.</em></h2>
              <p>{company.history}</p>
              <div className="story-facts"><div><span>Founded</span><strong>{company.founded}</strong></div><div><span>Headquarters</span><strong>{company.location}</strong></div></div>
              <div className="founders-block"><span className="overline">FOUNDING TEAM</span>{company.founders.map((founder) => <div className="founder-row" key={founder.name}><div className="founder-avatar">{founder.name.slice(0, 1)}</div><div><strong>{founder.name}</strong><span>{founder.role}</span><p>{founder.bio}</p></div></div>)}</div>
            </div>
          </div>
        </section>

        <section className="leadership-section section-pad" id="leadership" data-scroll-reveal>
          <div className="container">
            <div className="section-kicker"><span>05 / LEADERSHIP & GOVERNANCE</span><i /></div>
            <div className="leadership-heading">
              <div><p className="overline">The people behind the vision</p><h2>Leadership with<br /><em>purpose and direction.</em></h2></div>
              <p className="section-side-copy">Meet a sample of the leadership roles that shape the XMR ecosystem. These are illustrative demo profiles for the website layout, not verified company appointments.</p>
            </div>
            <div className="leadership-grid">
              {leadershipProfiles.map((person) => (
                <a className="leader-card" key={person.code} href={`/leadership/${person.id}`} aria-label={`Open ${person.name} profile`}>
                  <div className="leader-photo-wrap">
                    <img src={person.image} alt={`${person.name} — demo profile`} loading="lazy" />
                    <span className="leader-code">{person.code}</span>
                    <span className="leader-open-record">OPEN PERSONNEL RECORD <ArrowUpRight size={14} /></span>
                  </div>
                  <div className="leader-info">
                    <span className="leader-region">{person.region}</span>
                    <h3>{person.name}</h3>
                    <p className="leader-role">{person.role}</p>
                    <span className="leader-view-profile">VIEW PROFILE <ArrowUpRight size={14} /></span>
                  </div>
                </a>
              ))}
            </div>
            <p className="leadership-disclaimer">DEMO CONTENT · Names, portraits and biographies are illustrative placeholders and should be replaced with approved company leadership information before publication.</p>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact" data-scroll-reveal>
          <div className="container contact-grid">
            <div className="contact-copy">
              <div className="section-kicker"><span>06 / CONTACT</span><i /></div>
              <p className="overline">Let’s build something meaningful</p>
              <h2>Have a project<br />in <em>mind?</em></h2>
              <p>Talk to our team about product inquiries, business partnerships, distribution or other opportunities.</p>
              <div className="contact-detail"><span>LOCATION</span><strong>Bangladesh</strong></div>
              {company.email && <div className="contact-detail"><span>EMAIL</span><strong>{company.email}</strong></div>}
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>YOUR MESSAGE</span><Send size={18} /></div>
              <div className="form-row">
                <label>Your name<input required minLength={2} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" /></label>
                <label>Email address<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
              </div>
              <label>Company <span className="optional">(OPTIONAL)</span><input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Your organization" /></label>
              <label>Subject<select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}><option>General inquiry</option><option>Product inquiry</option><option>Business partnership</option><option>Distribution</option><option>Careers</option></select></label>
              <label>Your message<textarea required minLength={10} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us a little about what you have in mind..." /></label>
              {status === 'success' && <div className="form-feedback success"><CheckCircle2 size={17} /> Message sent. Thank you for contacting XMR Electronics.</div>}
              {status === 'error' && <div className="form-feedback error">{error}</div>}
              <button className="button button-primary form-submit" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'} <ArrowUpRight size={17} /></button>
              <p className="form-privacy">Your information will only be used to respond to your inquiry.</p>
            </form>
          </div>
        </section>
        <section className="closing-band"><div className="container closing-inner"><span>THE FUTURE IS BUILT, NOT WAITED FOR.</span><a href="#home">Back to top <ArrowUpRight size={16} /></a></div></section>
      </main>
      <Footer />
    </>
  );
}

export default App;
