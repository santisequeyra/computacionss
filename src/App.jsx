import "./App.css";
import logo from "./assets/logo.png";
import { LINKS, SERVICES, STEPS } from "./data";
import { SiteHeader, HeroLogo } from "./SiteBrand";
import { WhatsAppIcon, InstagramIcon } from "./ContactIcons";

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.8V24C19.62 23.09 24 18.1 24 12.07z" />
  </svg>
);

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v15H.22V8zm7.28 0h4.37v2.05h.06c.61-1.16 2.1-2.38 4.32-2.38 4.62 0 5.47 3.04 5.47 7V23h-4.55v-7.38c0-1.76-.03-4.02-2.45-4.02-2.45 0-2.83 1.92-2.83 3.89V23H7.5V8z" />
  </svg>
);

const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 7L22 7" />
  </svg>
);

const CONTACTS = [
  {
    name: "WhatsApp",
    detail: "Respuesta rápida — es la mejor forma de contactarme",
    href: LINKS.whatsapp,
    Icon: WhatsAppIcon,
    className: "contact-whatsapp",
  },
  {
    name: "Instagram",
    detail: "@computacionss — novedades y trabajos realizados",
    href: LINKS.instagram,
    Icon: InstagramIcon,
    className: "contact-instagram",
  },
  {
    name: "Facebook",
    detail: "ComputacionSS en Facebook",
    href: LINKS.facebook,
    Icon: FacebookIcon,
    className: "contact-facebook",
  },
  {
    name: "LinkedIn",
    detail: "Conectemos y crezcamos juntos en LinkedIn!",
    href: LINKS.linkedin,
    Icon: LinkedInIcon,
    className: "contact-linkedin",
  },
  {
    name: "Email",
    detail: "Si preferís, escribime un email y te respondo a la brevedad",
    href: LINKS.email,
    Icon: MailIcon,
    className: "contact-email",
  },
];

function App() {
  return (
    <div className="page">
      <div className="grid-bg" aria-hidden="true" />

      <SiteHeader homeHref="#inicio">
        <a className="btn btn-whatsapp btn-sm" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
          <WhatsAppIcon className="btn-icon" />
        </a>
      </SiteHeader>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-content">
            <span className="badge">📍 Servicio técnico en La Plata</span>
            <h1>
              Tu computadora, <span className="text-pink">reparada</span>{" "}
              <span className="text-cyan">rápido</span> y{" "}
              <span className="text-amber">sin vueltas</span>.
            </h1>
            <p className="hero-text">
              Reparación, mantenimiento y armado de PC y notebooks. Atención
              personalizada, presupuesto claro y soluciones que duran.
            </p>
            <div className="hero-actions">
              <a className="btn btn-whatsapp" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="btn-icon" />
                Pedí tu presupuesto
              </a>
              <a className="btn btn-ghost" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>
          <HeroLogo />
        </section>

        <section className="section" id="servicios">
          <h2>
            ¿Qué puedo hacer <span className="text-cyan">por tu equipo</span>?
          </h2>
          <p className="section-sub">Servicios pensados para que tu compu vuelva a rendir al máximo.</p>
          <div className="services-grid">
            {SERVICES.map((service) => (
              <article key={service.title} className={`service-card accent-${service.accent}`}>
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>
            Así de <span className="text-pink">simple</span>
          </h2>
          <p className="section-sub">Tres pasos y tu equipo vuelve a funcionar.</p>
          <div className="steps">
            {STEPS.map((step) => (
              <div key={step.number} className="step">
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contacto">
          <h2>
            ¡<span className="text-amber">Contactame</span>!
          </h2>
          <p className="section-sub">Elegí el canal que más te guste. Te respondo a la brevedad.</p>
          <div className="contact-grid">
            {CONTACTS.map(({ name, detail, href, Icon, className }) => (
              <a
                key={name}
                className={`contact-card ${className}`}
                href={href}
                target="_blank"
                rel="noreferrer"
              >
                <Icon className="contact-icon" />
                <span className="contact-name">{name}</span>
                <span className="contact-detail">{detail}</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <img src={logo} alt="" className="footer-logo" />
        <p>
          © {new Date().getFullYear()} ComputaciónSS — Servicio técnico en La
          Plata, Buenos Aires.
        </p>
      </footer>
    </div>
  );
}

export default App;
