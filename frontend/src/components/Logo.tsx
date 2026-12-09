type LogoProps = { compact?: boolean; light?: boolean };

export default function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="XMR Electronics home">
      <img className="brand-logo" src="/logo.png" alt="XMR Electronics LTD" />
    </a>
  );
}
