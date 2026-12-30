import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Logo, WaButton } from "./ui";

// Barre complète en haut de page ; se réduit en capsule (section en cours + progression) quand on descend.
export default function Nav({ t, h, contact, lang, onLang }) {
  const { scrollY, scrollYProgress } = useScroll();
  const [mini, setMini] = useState(false);
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("top");

  useMotionValueEvent(scrollY, "change", (y) => {
    const d = y - (scrollY.getPrevious() ?? 0);
    if (y < 120) setMini(false);
    else if (d > 2) { setMini(true); setOpen(false); }
    else if (d < -12) setMini(false);
  });

  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(e.target.dataset.nav)), { rootMargin: "-45% 0px -54% 0px" });
    document.querySelectorAll("[data-nav]").forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const key = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  const label = h.nav.find(([, id]) => id === here)?.[0] ?? (here === "day" ? h.demoNav : h.start);
  const spring = { type: "spring", stiffness: 380, damping: 36 };

  return (
    <header className="nav">
      <motion.div layout transition={spring} className={`pill${mini ? " mini" : ""}${open ? " open" : ""}`} style={{ borderRadius: 22 }}>
        <motion.div layout="position" transition={spring} className="pill-row">
          <a className="brand" href="#top" aria-label="Nation5"><Logo />{!mini && <span>Nation5</span>}</a>
          {mini ? (
            <button className="here" onClick={() => setMini(false)} aria-label={`${label}. ${h.menu}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span key={label} initial={{ y: 14, opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }} exit={{ y: -14, opacity: 0, filter: "blur(6px)" }}>{label}</motion.span>
              </AnimatePresence>
              <svg className="ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><motion.circle className="go" cx="12" cy="12" r="9" style={{ pathLength: scrollYProgress }} /></svg>
            </button>
          ) : (
            <>
              <nav aria-label="Navigation">{h.nav.map(([l, id]) => <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined}>{l}</a>)}</nav>
              <div className="langs" role="group" aria-label={t.langLabel}>
                {["fr", "en"].map((l) => <button key={l} lang={l} aria-pressed={lang === l} aria-label={t.langNames[l]} onClick={() => onLang(l)}>{l.toUpperCase()}</button>)}
              </div>
              <WaButton contact={contact} text={t.whatsappHello} newTab={t.newTab} className="btn small cta">{h.write}</WaButton>
              <button className="burger" aria-expanded={open} aria-label={open ? h.close : h.menu} onClick={() => setOpen(!open)}><i /><i /></button>
            </>
          )}
        </motion.div>
        <AnimatePresence>
          {open && !mini && (
            <motion.nav className="drop" aria-label="Navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {h.nav.map(([l, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
