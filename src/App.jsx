import { useEffect, useState } from "react";
import { content, contact } from "./data/content.js";
import { home } from "./data/home.js";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Day from "./components/Day";
import Offers from "./components/Offers";
import About from "./components/About";
import Ask from "./components/Ask";
import Evening from "./components/Evening";

const read = () => { try { return localStorage.getItem("lang") === "en" ? "en" : "fr"; } catch { return "fr"; } };

export default function App() {
  const [lang, setLang] = useState(read);
  const t = content[lang];
  const h = home[lang];
  const p = { t, h, contact };

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* stockage indisponible */ }
  }, [lang]);

  // Lien direct (…/Portfolio/#services) : la section n'existe qu'après le premier rendu
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <Header {...p} lang={lang} onLang={setLang} />
      <main id="main" tabIndex={-1}>
        <Hero {...p} />
        <Work {...p} />
        <Day {...p} />
        <Offers {...p} />
        <About {...p} />
        <Ask {...p} />
      </main>
      <Evening {...p} />
    </>
  );
}
