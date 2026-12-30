import { useEffect, useRef, useState } from "react";
import { Logo, WaButton } from "./ui";

export default function Header({ t, h, contact, lang, onLang }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const box = useRef(null);

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const out = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", out);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", out); };
  }, [open]);

  return (
    <header ref={box} className={`top${solid || open ? " solid" : ""}`}>
      <div className="wrap bar">
        <a className="brand" href="#top"><Logo />Nation5</a>
        <nav id="menu" className={open ? "open" : ""} aria-label={h.menu}>
          {h.nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="langs" role="group" aria-label={t.langLabel}>
          {["fr", "en"].map((l) => (
            <button key={l} lang={l} aria-pressed={lang === l} aria-label={t.langNames[l]} onClick={() => onLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        <WaButton contact={contact} text={t.whatsappHello} newTab={t.newTab} className="btn small cta">{h.write}</WaButton>
        <button ref={btn} className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? h.close : h.menu}</button>
      </div>
    </header>
  );
}
