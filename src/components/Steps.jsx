import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Words from "./Words";
import { Count } from "./Day";

const list = { on: { transition: { staggerChildren: 0.28, delayChildren: 0.25 } } };
const it = { off: { opacity: 0, y: 22 }, on: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 220, damping: 22 } } };

function Visual({ i, v, t }) {
  const show = { className: `vis v${i}`, variants: list, initial: "off", whileInView: "on", viewport: { once: true, amount: 0.5 }, "aria-hidden": true };
  if (i === 0) return <motion.div {...show}>{v.map((x, k) => <motion.p key={x} variants={it} className={k === 2 ? "me" : ""}>{x}</motion.p>)}</motion.div>;
  if (i === 1) return <motion.div {...show}><div className="paper">{v.map((x) => <motion.p key={x} variants={it}><svg viewBox="0 0 20 20"><motion.path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" variants={{ off: { pathLength: 0 }, on: { pathLength: 1, transition: { duration: 0.5, delay: 0.15 } } }} /></svg>{x}</motion.p>)}</div></motion.div>;
  if (i === 2) return <motion.div {...show}>{t.paymentMethods.map((x) => <motion.p key={x} variants={it}>{x}</motion.p>)}<motion.b variants={it}>{v[0]}</motion.b></motion.div>;
  return (
    <motion.div {...show}><div className="web"><div className="url"><i /><i /><i /><span>{v[0]}</span></div>
      {["a", "b", "c", "d", "e"].map((x) => <motion.div key={x} className={x} variants={it} />)}
      <motion.b variants={it}>{v[1]}</motion.b></div></motion.div>
  );
}

function Step({ s, i, n, p, t, still }) {
  // Une carte ne recule que lorsque la suivante commence à la recouvrir
  const a = i / (n - 0.12) + 0.02, b = (i + 1) / (n - 0.12) - 0.05;
  const scale = useTransform(p, [a, b], [1, 0.93]);
  const filter = useTransform(p, [a, b], ["blur(0px) brightness(1)", "blur(6px) brightness(0.62)"]);
  const last = i === n - 1 || still;
  return (
    <li style={{ top: `calc(96px + ${i * 14}px)` }}>
      <motion.article className={`c${i}`} style={last ? {} : { scale, filter }}>
        <div><h3>{s.t}</h3><p>{s.d}</p></div><Visual i={i} v={s.v} t={t} />
      </motion.article>
    </li>
  );
}

export default function Steps({ t, h }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  return (
    <section className="steps" id="steps" data-nav="steps">
      <div className="wrap">
        <Words lines={h.stepsTitle} className="mid" />
        <ol ref={ref}>{h.steps.map((s, i) => <Step key={s.t} {...{ s, i, t, still }} n={h.steps.length} p={scrollYProgress} />)}</ol>
        <dl className="facts">{h.facts.map(([n, x]) => <div key={x}><dt><Count to={n} locale={t.locale} /></dt><dd>{x}</dd></div>)}</dl>
      </div>
    </section>
  );
}
