import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const people = [
  { slug: 'adrian-cole', name: 'Adrian Cole', role: 'Founder & Chairman', region: 'Global Strategy', code: 'XMR / 001', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { slug: 'mohammad-mahfuz-rahman', name: 'Mohammad Mahfuz Rahman', role: 'Chief Executive Officer', region: 'Executive Office', code: 'XMR / 002', image: 'https://github.com/mahfuz0712.png?size=1200' },
  { slug: 'ethan-brooks', name: 'Ethan Brooks', role: 'Chief Technology Officer', region: 'Technology & R&D', code: 'XMR / 003', image: 'https://randomuser.me/api/portraits/men/46.jpg' },
  { slug: 'farhan-ahmed', name: 'Farhan Ahmed', role: 'Country Manager — Bangladesh', region: 'Bangladesh Operations', code: 'XMR / 004', image: 'https://randomuser.me/api/portraits/men/75.jpg' },
  { slug: 'olivia-bennett', name: 'Olivia Bennett', role: 'Director of Operations', region: 'Operations & Supply Chain', code: 'XMR / 005', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { slug: 'daniel-kim', name: 'Daniel Kim', role: 'Board Director', region: 'Board of Directors', code: 'XMR / 006', image: 'https://randomuser.me/api/portraits/men/11.jpg' },
];
export default function LeadershipPage() {
  return <><Navbar /><main className="leadership-section section-pad"><div className="container">
    <div className="section-kicker"><span>LEADERSHIP & GOVERNANCE</span><i /></div>
    <div className="leadership-heading"><div><p className="overline">The people behind the vision</p><h1>Leadership with<br /><em>purpose and direction.</em></h1></div><p className="section-side-copy">Illustrative demonstration profiles. These are not verified company appointments.</p></div>
    <div className="leadership-grid">{people.map(person => <a className="leader-card" key={person.code} href={`/leadership/${person.slug}`}><div className="leader-photo-wrap"><img src={person.image} alt={person.name} /><span className="leader-code">{person.code}</span><span className="leader-open-record">OPEN PERSONNEL RECORD</span></div><div className="leader-info"><span className="leader-region">{person.region}</span><h3>{person.name}</h3><p className="leader-role">{person.role}</p><span className="leader-view-profile">VIEW PROFILE ↗</span></div></a>)}</div>
    <p className="leadership-disclaimer">DEMO CONTENT · Names, portraits and biographies are illustrative placeholders.</p>
  </div></main><Footer /></>;
}