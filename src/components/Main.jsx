import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin, faArrowDown } from "./icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faCalendarCheck } from "@fortawesome/free-solid-svg-icons";
import { waLink } from "./whatsapp";

export default function Main({ t, contact }) {
  return (
    <section className="hero" id="top">
      <div className="hero-wave" aria-hidden="true" />
      <div className="hero-inner">
        <div className="avatar enter" style={{ "--d": "100ms" }}>
          {contact.photo ? <img src={contact.photo} alt={t.name} /> : <span>{contact.initials}</span>}
        </div>
        <div className="hero-content">
          <span className="available enter" style={{ "--d": "150ms" }}>
            <span className="dot" /> {t.available}
          </span>
          <div className="socials enter" style={{ "--d": "200ms" }}>
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label={`LinkedIn (${t.newTab})`}><FontAwesomeIcon icon={faLinkedin} /></a>
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label={`GitHub (${t.newTab})`}><FontAwesomeIcon icon={faGithub} /></a>
          </div>
          <h1 className="enter" style={{ "--d": "300ms" }}>{t.name}</h1>
          <p className="hero-role enter" style={{ "--d": "450ms" }}>
            {t.role}
            <span className="role-bar" />
          </p>
          <p className="hero-intro enter" style={{ "--d": "600ms" }}>
            {t.intro.map((part, i) => (typeof part === "string" ? part : <strong key={i}>{part.b}</strong>))}
          </p>
          <div className="hero-actions enter" style={{ "--d": "750ms" }}>
            <a className="pill primary" href="#services">
              <FontAwesomeIcon icon={faCalendarCheck} /> {t.seeRates}
            </a>
            <a
              className="pill wa"
              href={waLink(contact.whatsapp, t.whatsappHello)}
              target="_blank"
              rel="noreferrer"
              aria-label={`${t.whatsappCta} (${t.newTab})`}
            >
              <FontAwesomeIcon icon={faWhatsapp} /> {t.whatsappCta}
            </a>
          </div>
        </div>
      </div>
      <a className="scroll-hint" href="#expertise" aria-label={t.nav[0][0]}>
        <FontAwesomeIcon icon={faArrowDown} />
      </a>
    </section>
  );
}
