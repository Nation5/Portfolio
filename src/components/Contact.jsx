import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faCheck } from "@fortawesome/free-solid-svg-icons";
import Reveal from "./Reveal";

// Sur ordinateur, les liens tel: ne font rien et mailto: dépend d'un logiciel de messagerie.
// Le bouton d'appel devient donc « Copier le numéro » et l'adresse e-mail est copiée en plus.
const desktopQuery = "(hover: hover) and (pointer: fine)";
const matchesDesktop = () =>
  typeof window !== "undefined" && !!window.matchMedia?.(desktopQuery).matches;

function useIsDesktop() {
  const [desktop, setDesktop] = useState(matchesDesktop);
  useEffect(() => {
    const mq = window.matchMedia?.(desktopQuery);
    if (!mq) return;
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return desktop;
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function Contact({ t, contact }) {
  const c = t.contactCards;
  const desktop = useIsDesktop();
  // { key: "call" | "email", ok: true | false }
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!result?.ok) return; // un échec reste affiché tant que l'utilisateur n'a pas réessayé
    const id = setTimeout(() => setResult(null), 2500);
    return () => clearTimeout(id);
  }, [result]);

  const cards = [
    { key: "call", icon: faPhone, ...c.call, value: contact.phone, href: `tel:+${contact.whatsapp}`, blockOnDesktop: true, doneText: t.copiedPhone },
    { key: "email", icon: faEnvelope, ...c.email, value: contact.email, href: `mailto:${contact.email}`, blockOnDesktop: false, doneText: t.copiedEmail },
  ];

  const onClick = async (e, card) => {
    if (!desktop) return; // mobile : appel / messagerie natifs
    if (card.blockOnDesktop) e.preventDefault();
    const ok = await copy(card.value);
    // Pour l'e-mail, le logiciel de messagerie s'ouvre de toute façon : on ne signale que la réussite.
    if (ok || card.blockOnDesktop) setResult({ key: card.key, ok });
  };

  const status = result ? (result.ok ? cards.find((k) => k.key === result.key).doneText : t.copyFailed) : "";

  return (
    <section className="section" id="contact">
      <div className="contact-head">
        <Reveal>
          <span className="eyebrow">{t.contactEyebrow}</span>
          <h2 className="contact-title">{t.contactTitle}</h2>
        </Reveal>
        <Reveal as="p" variant="fade" className="contact-sub" delay={150}>{t.contactText}</Reveal>
      </div>

      <div className="contact-cards">
        {cards.map((card, i) => {
          const done = result?.key === card.key && result.ok;
          const failed = result?.key === card.key && !result.ok;
          return (
            <Reveal as="article" key={card.key} delay={i * 110} className={`contact-card card ${card.key}`}>
              <span className="contact-icon"><FontAwesomeIcon icon={card.icon} /></span>
              <h3>{card.title}</h3>
              <p className="contact-text">{card.text}</p>
              <p className={`contact-value${failed ? " highlight" : ""}`}>{card.value}</p>
              <a className="contact-btn" href={card.href} onClick={(e) => onClick(e, card)}>
                {done ? (
                  <><FontAwesomeIcon icon={faCheck} /> {t.copied}</>
                ) : desktop && card.ctaDesktop ? (
                  card.ctaDesktop
                ) : (
                  card.cta
                )}
              </a>
              {failed && <p className="contact-error">{t.copyFailed}</p>}
            </Reveal>
          );
        })}
      </div>
      {/* Annonce pour les lecteurs d'écran */}
      <p className="sr-only" role="status" aria-live="polite">{status}</p>
    </section>
  );
}
