import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Refrigerator, Tv, Wind, WashingMachine, Laptop, Monitor, Cpu,
  Smartphone, Tablet, Server, Network, HardDrive, BatteryCharging,
  Cable, CircuitBoard, Code2, ShieldCheck, Zap, ArrowUpRight,
} from 'lucide-react';

const categories = [
  {
    id: 'home-appliances', number: '01', title: 'Home Appliances',
    description: 'Everyday home technology designed around comfort, convenience and dependable performance.',
    icon: Refrigerator,
    products: ['Refrigerators & freezers', 'Smart TVs & TV boxes', 'Air conditioners', 'Washing machines'],
  },
  {
    id: 'pc-laptops', number: '02', title: 'PCs & Laptops',
    description: 'Computing systems for home, education, creative work, business and demanding professional workloads.',
    icon: Laptop,
    products: ['Desktop computers & workstations', 'Laptops & notebooks', 'All-in-one PCs', 'Custom PC systems'],
  },
  {
    id: 'phones-tablets', number: '03', title: 'Phones & Tablets',
    description: 'Connected mobile devices for communication, productivity, entertainment and everyday use.',
    icon: Smartphone,
    products: ['Smartphones', 'Android tablets', 'Productivity tablets', 'Mobile accessories'],
  },
  {
    id: 'components', number: '04', title: 'PC Components',
    description: 'Core hardware components for building, upgrading and maintaining modern computing systems.',
    icon: Cpu,
    products: ['Motherboards & processors', 'Desktop RAM & SSDs', 'Power supply units', 'PC cases & cooling'],
  },
  {
    id: 'servers', number: '05', title: 'Servers & Infrastructure',
    description: 'Computing and physical infrastructure for business networks, applications and data workloads.',
    icon: Server,
    products: ['Tower & rack servers', 'Server racks & enclosures', 'Storage solutions', 'Power protection & UPS'],
  },
  {
    id: 'networking', number: '06', title: 'Networking',
    description: 'Connectivity products that help homes, offices and organizations stay connected.',
    icon: Network,
    products: ['Routers & Wi-Fi devices', 'Network switches', 'Wireless connectivity', 'Network accessories'],
  },
  {
    id: 'power-accessories', number: '07', title: 'Power & Accessories',
    description: 'Essential power products and practical accessories for personal and professional electronics.',
    icon: BatteryCharging,
    products: ['Power banks', 'Chargers & adapters', 'UPS systems', 'Cables & connectivity accessories'],
  },
  {
    id: 'displays', number: '08', title: 'Displays & Peripherals',
    description: 'The devices and accessories that complete modern computer and entertainment setups.',
    icon: Monitor,
    products: ['Computer monitors', 'Keyboards & mice', 'Webcams & audio devices', 'Display accessories'],
  },
];

const software = [
  { name: 'XMR Lab', type: 'Software & technology platform', description: 'XMR’s software-focused technology initiative.', href: 'https://xmrlablandingpage.onrender.com/', action: 'Visit XMR Lab', icon: Code2 },
  { name: 'MUX OS', type: 'Operating system project', description: 'An independent operating-system project in the XMR software ecosystem.', href: '/muxos', action: 'Explore MUX OS', icon: ShieldCheck },
];

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main className="products-catalog-page">
        <section className="products-catalog-hero section-pad">
          <div className="container">
            <div className="section-kicker"><span>02 / PRODUCTS & TECHNOLOGY</span><i /></div>
            <div className="products-catalog-heading">
              <div>
                <p className="overline">THE XMR PORTFOLIO</p>
                <h1>Technology for <em>everyday life.</em></h1>
              </div>
              <p className="products-catalog-lead">From personal devices and home appliances to enterprise infrastructure and software, explore the product families and technology areas across XMR Electronics.</p>
            </div>
            <div className="products-catalog-meta">
              <span><Zap size={15} /> COMPUTING</span>
              <span><CircuitBoard size={15} /> ELECTRONICS</span>
              <span><Network size={15} /> CONNECTIVITY</span>
              <span><Code2 size={15} /> SOFTWARE</span>
            </div>
          </div>
        </section>

        <section className="catalog-section section-pad">
          <div className="container">
            <div className="catalog-section-heading">
              <div><p className="overline">HARDWARE & DEVICES</p><h2>Explore product <em>categories.</em></h2></div>
              <p>Browse the areas where XMR develops its product portfolio, from consumer electronics to business-grade systems.</p>
            </div>
            <div className="catalog-grid">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <article className="catalog-card" id={category.id} key={category.id}>
                    <div className="catalog-card-top"><span>{category.number} / CATEGORY</span><Icon size={23} strokeWidth={1.5} /></div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <ul>{category.products.map((item) => <li key={item}>{item}</li>)}</ul>
                    <span className="catalog-card-index">XMR / {category.number}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="software-catalog-section section-pad">
          <div className="container">
            <div className="catalog-section-heading">
              <div><p className="overline">BEYOND HARDWARE</p><h2>Software & <em>platforms.</em></h2></div>
              <p>XMR’s work also extends into software, operating systems and technology experiences.</p>
            </div>
            <div className="software-catalog-grid">
              {software.map((item) => {
                const Icon = item.icon;
                return <article className="software-catalog-card" key={item.name}>
                  <div className="software-catalog-icon"><Icon size={25} /></div>
                  <span>{item.type}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>{item.action} <ArrowUpRight size={15} /></a>
                </article>;
              })}
            </div>
          </div>
        </section>
        <section className="catalog-note-band"><div className="container"><p>PRODUCT PORTFOLIO</p><span>Category overview — individual models, specifications and availability will be published as product releases are announced.</span></div></section>
      </main>
      <Footer />
    </>
  );
}
