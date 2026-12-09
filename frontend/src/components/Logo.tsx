type LogoProps = { compact?: boolean; light?: boolean };

export default function Logo({ compact = false, light = false }: LogoProps) {
  return (
    <a className={`brand ${light ? 'brand-light' : ''}`} href="#home" aria-label="XMR Electronics home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>XMR</strong>
          <small>ELECTRONICS LTD</small>
        </span>
      )}
    </a>
  );
}
