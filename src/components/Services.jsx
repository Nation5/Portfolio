import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faCheck, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { topicIcons } from "./icons";
import { waLink } from "./whatsapp";
import Reveal from "./Reveal";

const payClass = (m) =>
  m.startsWith("M-Pesa") ? "mpesa" : m.startsWith("Airtel") ? "airtel" : m.startsWith("Orange") ? "orange" : "bank";

export default function Services({ t, contact }) {
  const fmt = (n) => n.toLocaleString(t.locale);

  return (
    <section className="section" id="services">
      <Reveal as="h2" className="section-title">{t.servicesTitle}</Reveal>
      <Reveal as="p" variant="fade" className="lead services-intro">{t.servicesIntro}</Reveal>

      {/* Produits finis : prix fixe */}
      <Reveal as="h3" className="pricing-group-title">
        {t.packagesTitle} <span className="pricing-group-sub">{t.packagesSub}</span>
      </Reveal>
      <div className="pricing-grid">
        {t.packages.map((p, i) => (
          <Reveal as="article" key={p.name} delay={i * 110} className="price-card card">
            <span className="price-icon"><FontAwesomeIcon icon={topicIcons[p.icon]} /></span>
            <h3>{p.name}</h3>
            <p className="price">
              {p.from && <span className="from">{t.fromLabel}</span>}
              <span className="amount">${fmt(p.price)}</span>
              {!p.from && <span className="unit">{t.fixedPrice}</span>}
            </p>
            <ul className="price-list">
              {p.items.map((it) => (
                <li key={it}><FontAwesomeIcon icon={faCheck} />{it}</li>
              ))}
            </ul>
            <a
              className="btn wa full"
              href={waLink(contact.whatsapp, t.orderMessage(p.name, fmt(p.price), p.from))}
              target="_blank"
              rel="noreferrer"
            >
              <FontAwesomeIcon icon={faWhatsapp} /> {t.orderService}
              <span className="sr-only"> : {p.name} ({t.newTab})</span>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Consultances : à l'heure */}
      <Reveal as="h3" className="pricing-group-title">
        {t.hourlyTitle} <span className="pricing-group-sub">{t.hourlySub}</span>
      </Reveal>
      <Reveal as="ul" className="rate-list card">
        {t.services.map((s) => (
          <li key={s.name} className="rate-row">
            <span className="price-icon small"><FontAwesomeIcon icon={topicIcons[s.icon]} /></span>
            <div className="rate-info">
              <h4>{s.name}</h4>
              <p>{s.items.join(" · ")}</p>
            </div>
            <p className="rate-price">
              <span className="amount">${s.price}</span>
              <span className="unit">{t.perHour}</span>
            </p>
            <a
              className="btn wa rate-btn"
              href={waLink(contact.whatsapp, t.bookMessage(s.name, s.price))}
              target="_blank"
              rel="noreferrer"
            >
              <FontAwesomeIcon icon={faWhatsapp} /> {t.bookService}
              <span className="sr-only"> : {s.name} ({t.newTab})</span>
            </a>
          </li>
        ))}
      </Reveal>

      <Reveal className="steps card">
        <h3>{t.stepsTitle}</h3>
        <ol className="steps-list">
          {t.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </Reveal>

      <Reveal className="payments card">
        <div className="payments-head">
          <FontAwesomeIcon icon={faShieldHalved} />
          <h3>{t.paymentTitle}</h3>
        </div>
        <ul className="pay-list">
          {t.paymentMethods.map((m) => (
            <li key={m} className={`pay ${payClass(m)}`}>{m}</li>
          ))}
        </ul>
        <p className="pay-note">{t.paymentNote}</p>
      </Reveal>
    </section>
  );
}
