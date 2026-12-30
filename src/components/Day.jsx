import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import Words from "./Words";
const T = 5600;

export function Count({ from = 0, to, locale, unit = "", dur = 1.2 }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const still = useReducedMotion();
  const f = (v) => `${Math.round(v).toLocaleString(locale)}${unit && ` ${unit}`}`;
  useEffect(() => {
    if (!seen || still) return;
    const a = animate(from, to, { duration: dur, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => { if (ref.current) ref.current.textContent = f(v); } });
    return () => a.stop();
  });
  return <span ref={ref}>{f(to)}</span>;
}

const pop = (d) => ({ initial: { opacity: 0, y: 18, scale: 0.94 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { delay: d, type: "spring", stiffness: 260, damping: 24 } });

function Screen({ step, d, h, locale }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="stat"><span>{h.day[step].h}</span><i /><svg viewBox="0 0 44 12"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z" /><rect x="24" y="1" width="17" height="10" rx="3" fill="none" stroke="currentColor" /><rect x="26" y="3" width="11" height="6" rx="1.5" /></svg></div>
      <AnimatePresence mode="popLayout">
        {step === 0 ? (
          <motion.div className="chat" key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -60 }}>
            <div className="who"><b>G</b><span>{d.contact}<small>{d.online}</small></span></div>
            <motion.p className="dots" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], height: [38, 38, 38, 0], marginTop: [18, 18, 18, 0] }} transition={{ duration: 1.5, times: [0, 0.1, 0.9, 1] }}><i /><i /><i /></motion.p>
            <motion.p className="in" {...pop(1.5)}>{d.msg}<small>16:05</small></motion.p>
          </motion.div>
        ) : (
          <motion.div className="app" key="app" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
            <strong className="ttl">{d.app}</strong>
            <div className="tot"><b>{step === 2 ? <Count key="c" from={d.before} to={d.after} locale={locale} unit={d.unit} dur={1.8} /> : `${d.before.toLocaleString(locale)} ${d.unit}`}</b><span>{d.total}</span></div>
            <motion.div className="ord" {...pop(0.35)}>
              <div className="l1"><b>{d.contact}</b><b>{d.amount}</b></div><p>{d.item}</p><small>{d.meta}</small>
              <div className="tags">{d.st.map((s, i) => <span key={s} className={(step === 2 ? 2 : 0) === i ? "on" : ""}>{s}</span>)}<span className={step === 2 ? "on paid" : ""}>{d.paid}</span></div>
            </motion.div>
            {step === 1 && <motion.p className="out" {...pop(1.3)}>{d.reply}<small>16:06</small></motion.p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Day({ t, h }) {
  const [step, setStep] = useState(0);
  const still = useReducedMotion();
  const [play, setPlay] = useState(true);
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.35 });
  const run = play && seen && !still;

  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => setStep((step + 1) % 3), T);
    return () => clearTimeout(id);
  }, [run, step]);

  const glow = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); };

  return (
    <section className="day" data-nav="day" onPointerMove={glow}>
      <div className="wrap day-in" ref={ref}>
        <div>
          <Words lines={h.dayTitle} />
          <ol className="acts3">
            {h.day.map((s, i) => (
              <li key={s.h}>
                <button aria-pressed={step === i} onClick={() => { setStep(i); setPlay(false); }}>
                  {step === i && <motion.span layoutId="sel" className="sel" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
                  <span className="tx"><b>{s.t}</b><span>{s.d}</span></span>
                  {step === i && run && <motion.i key={step} className="time" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: T / 1000, ease: "linear" }} />}
                </button>
              </li>
            ))}
          </ol>
          {!still && <button className="pp" onClick={() => setPlay(!play)} aria-label={play ? h.pause : h.play}><svg viewBox="0 0 20 20" aria-hidden="true">{play ? <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" /> : <path d="M6 3.5v13l10-6.5z" />}</svg></button>}
        </div>
        <motion.figure className="demo" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <div className="scene"><Screen step={step} d={h.demo} h={h} locale={t.locale} /></div>
          <figcaption>{h.demo.note}</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
