import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import Words from "./Words";

// Terminal qui s'écrit tout seul ; le texte complet reste lisible par les lecteurs d'écran.
function Terminal({ h, contact }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.35 });
  const still = useReducedMotion();
  const all = h.term.reduce((a, [, s]) => a + s.length, 0);
  const [n, setN] = useState(0);
  const shown = still ? all : Math.min(n, all);

  useEffect(() => {
    if (!seen || still || n >= all) return;
    let c = 0;
    const line = h.term.find(([, s]) => (c += s.length) > n);
    const id = setTimeout(() => setN(n + (line[0] === "cmd" ? 1 : 4)), line[0] === "cmd" ? 75 : 22);
    return () => clearTimeout(id);
  }, [seen, still, n, all, h]);

  let left = shown;
  return (
    <div className="term" ref={ref}>
      <div className="tbar" aria-hidden="true"><i /><i /><i /><span>nation5</span></div>
      <div className="tin">
        <img src={contact.photo} alt={h.photoAlt} width="600" height="600" loading="lazy" />
        <div className="ty">
          <div className="sr">{h.term.map(([k, s]) => k === "say" && <p key={s}>{s}</p>)}</div>
          <div aria-hidden="true">
            {h.term.map(([k, s]) => {
              const cut = Math.max(0, Math.min(left, s.length));
              const now = left >= 0 && left < s.length;
              left -= s.length;
              return <p key={s} className={k}><span className={k === "cmd" && !cut && !now ? "ps no" : "ps"}>{s.slice(0, cut)}</span>{now && <u />}<span className="ghost">{s.slice(cut)}</span></p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About({ t, h, contact }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5], [90, 0]);
  const past = [{ title: t.featured.name, text: t.featured.text }, ...t.projects];
  return (
    <section className="about" id="about" data-nav="about" ref={ref}>
      <div className="wrap">
        <Words lines={h.aboutTitle} className="huge" />
        <motion.div className="tw" style={{ y }}><Terminal key={h.term[0][1]} h={h} contact={contact} /></motion.div>
        <h3 className="sub">{h.fieldTitle}</h3>
        <div className="skills">
          {t.expertise.map((e) => <details key={e.title} name="skills"><summary>{e.title}</summary><p>{e.text}</p><p className="note">{e.tools.join(", ")}</p></details>)}
        </div>
        <details className="past"><summary>{h.fieldPast}</summary><dl className="field">{past.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl><p className="note">{t.projectsNote}</p></details>
      </div>
    </section>
  );
}
