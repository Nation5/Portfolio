import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Words from "./Words";

export default function About({ t, h, contact }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.7], ["-7%", "7%"]);
  const past = [{ title: t.featured.name, text: t.featured.text }, ...t.projects];
  return (
    <section className="about" id="about" data-nav="about" ref={ref}>
      <div className="wrap">
        <div className="who2">
          <div className="portrait"><motion.img style={still ? {} : { y }} src={contact.photo} alt={h.photoAlt} width="600" height="600" loading="lazy" /></div>
          <div><Words lines={h.aboutTitle} />{h.bio.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
        <h3 className="sub">{h.fieldTitle}</h3>
        <div className="skills">
          {t.expertise.map((e) => <details key={e.title} name="skills"><summary>{e.title}</summary><p>{e.text}</p><p className="note">{e.tools.join(", ")}</p></details>)}
        </div>
        <details className="past"><summary>{h.fieldPast}</summary><dl className="field">{past.map((p) => <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>)}</dl><p className="note">{t.projectsNote}</p></details>
      </div>
    </section>
  );
}
