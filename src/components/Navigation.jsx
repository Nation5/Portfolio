import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon, faBars, faXmark } from "./icons";
import { waLink } from "./whatsapp";

export default function Navigation({ t, contact, mode, onModeChange, lang, onLangChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Surligne la section visible
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["top", ...t.nav.map(([, id]) => id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [t]);

  // Menu mobile : Échap ou clic à l'extérieur le ferment, le focus revient sur le bouton Menu
  useEffect(() => {
    if (!open) return;
    const close = (returnFocus) => {
      setOpen(false);
      if (returnFocus) menuBtnRef.current?.focus();
    };
    const onKey = (e) => { if (e.key === "Escape") close(true); };
    const onPointer = (e) => { if (!headerRef.current?.contains(e.target)) close(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const modeLabel = mode === "dark" ? t.lightMode : t.darkMode;

  return (
    <header ref={headerRef} className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="navbar-inner">
        <div className="navbar-left">
          <a className="brand" href="#top" aria-label="Nation5">
            <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
              <path d="M4 96V4A44 44 0 0 1 48 48V96Z" />
              <path d="M96 4V96A44 44 0 0 1 52 52V4Z" />
            </svg>
            <span>Nation5</span>
          </a>
          <button
            ref={menuBtnRef}
            className="icon-btn menu-btn"
            onClick={() => setOpen(!open)}
            aria-label={t.menu}
            aria-expanded={open}
            aria-controls="main-nav"
          >
            <FontAwesomeIcon icon={open ? faXmark : faBars} />
          </button>
          <button className="icon-btn mode-btn" onClick={onModeChange} aria-label={modeLabel} title={modeLabel}>
            <FontAwesomeIcon key={mode} icon={mode === "dark" ? faSun : faMoon} className="spin-in" />
          </button>
          <div className="lang" role="group" aria-label={t.langLabel}>
            {["fr", "en"].map((l) => (
              <button
                key={l}
                className={lang === l ? "on" : ""}
                onClick={() => onLangChange(l)}
                aria-pressed={lang === l}
                title={t.langNames[l]}
                lang={l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        <nav id="main-nav" aria-label={t.menu} className={`navbar-links${open ? " open" : ""}`}>
          {t.nav.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href={waLink(contact.whatsapp, t.whatsappHello)}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.book} (WhatsApp, ${t.newTab})`}
            onClick={() => setOpen(false)}
          >
            {t.book}
          </a>
        </nav>
      </div>
    </header>
  );
}
