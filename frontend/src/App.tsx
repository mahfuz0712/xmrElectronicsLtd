import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import TechnologyPage from './pages/TechnologyPage';
import SoftwarePage from './pages/SoftwarePage';
import MuxOSPage from './pages/MuxOSPage';
import LeadershipPage from './pages/LeadershipPage';
import LeadershipProfilePage from './pages/LeadershipProfilePage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/products') return <ProductsPage />;
  if (path === '/technology') return <TechnologyPage />;
  if (path === '/software') return <SoftwarePage />;
  if (path === '/muxos') return <MuxOSPage />;
  if (path === '/leadership') return <LeadershipPage />;
  if (path.startsWith('/leadership/')) return <LeadershipProfilePage />;
  if (path === '/contact') return <ContactPage />;
  return <HomePage />;
}
