import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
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

const read = () => { try { return localStorage.getItem("lang") === "en" ? "en" : "fr"; } catch { return "fr"; } };

export default function App() {
  const [lang, setLang] = useState(read);
  const p = { t: content[lang], h: home[lang], contact };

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
      <main id="main" tabIndex={-1}>
        <Stage {...p} />
        <Creed {...p} />
        <Day {...p} />
        <Steps {...p} />
        <Offers {...p} />
        <About {...p} />
        <Chat key={lang} {...p} />
      </main>
      <Evening {...p} />
    </MotionConfig>
  );
}
