import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useMotionValueEvent, useScroll } from "motion/react";
import Lenis from "lenis";
import { content, contact } from "./data/content.js";
import { home } from "./data/home.js";
import Nav from "./components/Nav";
import Stage from "./components/Stage";
import Creed from "./components/Creed";
import Day from "./components/Day";
import Steps from "./components/Steps";
import Offers from "./components/Offers";
import About from "./components/About";
import Chat from "./components/Chat";
import Evening from "./components/Evening";
import { WaButton } from "./components/ui";

const read = () => { try { return localStorage.getItem("lang") === "en" ? "en" : "fr"; } catch { return "fr"; } };

export default function App() {
  const [lang, setLang] = useState(read);
  const [float, setFloat] = useState(false);
  const page = useRef(null);
  const p = { t: content[lang], h: home[lang], contact };
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const vh = window.innerHeight;
    const end = document.getElementById("contact");
    setFloat(y > vh * 0.7 && end.getBoundingClientRect().top > vh * 0.7);
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* stockage indisponible */ }
  }, [lang]);

  // Défilement fluide, et liens directs (…/Portfolio/#services)
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const l = new Lenis({ autoRaf: true, anchors: { offset: -40 }, lerp: 0.11 });
    return () => l.destroy();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">{p.t.skip}</a>
      <Nav {...p} lang={lang} onLang={setLang} />
      <main id="main" tabIndex={-1} ref={page}>
        <Stage {...p} />
        <Creed {...p} />
        <Day {...p} />
        <Steps {...p} />
        <Offers {...p} />
        <About {...p} />
        <Chat key={lang} {...p} />
      </main>
      <Evening {...p} />
      <AnimatePresence>
        {float && <motion.div className="float" initial={{ y: 90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 90, opacity: 0 }}><WaButton contact={contact} text={p.t.whatsappHello} newTab={p.t.newTab}>{p.h.write}</WaButton></motion.div>}
      </AnimatePresence>
    </MotionConfig>
  );
}
