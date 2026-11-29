import { useEffect, useState } from "react";
import { content, contact } from "./data/content.js";
import Navigation from "./components/Navigation";
import Main from "./components/Main";
import Expertise from "./components/Expertise";
import Timeline from "./components/Timeline";
import Project from "./components/Project";
import Contact from "./components/Contact";
import Services from "./components/Services";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

const read = (key, fallback) => {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ }
};

export default function App() {
  const [mode, setMode] = useState(() => read("mode", "dark"));
  const [lang, setLang] = useState(() => read("lang", "fr"));
  const t = content[lang];

  useEffect(() => { save("mode", mode); }, [mode]);
  useEffect(() => { save("lang", lang); document.documentElement.lang = lang; }, [lang]);

  // Lien direct (…/Portfolio/#services) : la page est rendue après le chargement,
  // on fait donc défiler vers la section demandée une fois qu'elle existe.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className={`main-container ${mode}-mode`}>
      <a className="skip-link" href="#main">{t.skip}</a>
      <ScrollProgress label={t.toTop} />
      <Navigation
        t={t}
        contact={contact}
        mode={mode}
        onModeChange={() => setMode(mode === "dark" ? "light" : "dark")}
        lang={lang}
        onLangChange={setLang}
      />
      {/* key={lang} : relance les animations d'entrée au changement de langue */}
      <main key={lang} id="main" tabIndex={-1}>
        <Main t={t} contact={contact} />
        <Expertise t={t} />
        <Timeline t={t} />
        <Project t={t} />
        <Services t={t} contact={contact} />
        <Contact t={t} contact={contact} />
      </main>
      <Footer t={t} contact={contact} />
      <aside aria-label="WhatsApp">
        <WhatsAppFloat t={t} contact={contact} />
      </aside>
    </div>
  );
}
