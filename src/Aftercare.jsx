import { LINKS } from "./data";
import { InstagramIcon, WhatsAppIcon } from "./ContactIcons";
import { SiteHeader, HeroLogo } from "./SiteBrand";
import "./index.css";
import "./App.css";

export default function Aftercare() {
  return (
    <div className="page">
      <div className="grid-bg" aria-hidden="true" />
      <SiteHeader homeHref="/">
        <a className="btn btn-ghost btn-sm" href="/">Ir al inicio</a>
      </SiteHeader>

      <main>
        <section className="hero" aria-labelledby="thanks">
          <div className="hero-content">
            <h1 id="thanks">Gracias por <span className="text-pink">la confianza.</span></h1>
            <p className="hero-text">
              Me alegra que ya tengas tu compu de vuelta. Si tenés un minuto,
              contá cómo fue tu experiencia con mi atención. Tu reseña ayuda a
              que más gente de La Plata conozca mi trabajo.
              <br />
              <span className="text-amber">  -Santi</span>
            </p>
            <div className="hero-actions">
              <a className="btn btn-ghost" href={LINKS.googleProfile} target="_blank" rel="noreferrer">
                Ver perfil en Google Maps
              </a>
            </div>
          </div>
          <HeroLogo />
        </section>

        <section className="section" aria-labelledby="recommendations">
          <h2 id="recommendations">El <span className="text-cyan">boca a boca</span> me ayuda un montón.</h2>
          <div className="contact-grid">
            <a className="contact-card contact-instagram" href={LINKS.instagram} target="_blank" rel="noreferrer">
              <InstagramIcon className="contact-icon" />
              <span className="contact-name">Etiquetame en Instagram</span>
              <span className="contact-detail">Si subís una historia con tu compu, mencioname como @computacionss.</span>
            </a>
            <a className="contact-card contact-whatsapp" href={LINKS.shareWorkshop} target="_blank" rel="noreferrer">
              <WhatsAppIcon className="contact-icon" />
              <span className="contact-name">Pasale mi contacto a alguien</span>
              <span className="contact-detail">¿Conocés a alguien que necesita un técnico? Compartile la página del taller por WhatsApp.</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          El trabajo tiene 30 días de garantía sobre la falla por la que me trajiste el equipo.
          <br />
          Cualquier duda que tengas, no dudes en escribirme!
        </p>
        <a className="btn btn-ghost btn-sm" href={LINKS.postventa} target="_blank" rel="noreferrer">
          <WhatsAppIcon className="btn-icon" />Escribime por WhatsApp
        </a>
        <a className="btn btn-ghost btn-sm" href="/">Volver al inicio</a>
      </footer>
    </div>
  );
}
