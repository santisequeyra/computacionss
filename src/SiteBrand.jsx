import logo from "./assets/logo.png";

export function SiteHeader({ homeHref, children }) {
  return (
    <header className="header">
      <a className="brand" href={homeHref} aria-label="ComputaciónSS, inicio">
        <img src={logo} alt="" className="brand-logo" />
        <span className="brand-name">Computación<span className="brand-ss">SS</span></span>
      </a>
      {children}
    </header>
  );
}

export function HeroLogo() {
  return (
    <div className="hero-art">
      <div className="hero-glow" aria-hidden="true" />
      <img src={logo} alt="" className="hero-logo" />
    </div>
  );
}
