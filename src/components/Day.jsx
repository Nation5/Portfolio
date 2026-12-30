import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import Words, { Phrase } from "./Words";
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
    <div className="iph" aria-hidden="true">
    <div className="phone">
      <div className="stat"><span>{h.day[step].h}</span><svg viewBox="334 22 82 20"><rect x="336" y="33.5" width="3.4" height="4.8" rx="1" /><rect x="341.4" y="31" width="3.4" height="7.3" rx="1" /><rect x="346.8" y="28.2" width="3.4" height="10.1" rx="1" /><rect x="352.2" y="25.3" width="3.4" height="13" rx="1" /><path d="M363 30.3a12.2 12.2 0 0 1 17 0M366.6 33.6a7.3 7.3 0 0 1 9.8 0" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" /><circle cx="371.5" cy="36.6" r="1.8" /><rect x="386.6" y="25.6" width="24.6" height="12.4" rx="4" fill="none" stroke="currentColor" strokeOpacity=".4" /><rect x="388.6" y="27.6" width="18.4" height="8.4" rx="2.4" /></svg></div>
      <AnimatePresence mode="popLayout">
        {step === 0 ? (
          <motion.div className="chat" key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -60 }}>
            <div className="who"><svg viewBox="0 0 12 20"><path d="M10 2 2 10l8 8" /></svg><b>G</b><span>{d.contact}<small>{d.online}</small></span><svg className="call" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg></div>
            <p className="when">{d.today}</p>
            <motion.p className="dots" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 1, 0], height: [38, 38, 38, 0], marginTop: [18, 18, 18, 0] }} transition={{ duration: 1.5, times: [0, 0.1, 0.9, 1] }}><i /><i /><i /></motion.p>
            <motion.div className="in" {...pop(1.5)}>
              <div className="prod"><svg viewBox="0 0 40 48"><rect x="15" y="3" width="10" height="9" rx="2" fill="#c98a35" /><rect x="17" y="12" width="6" height="4" fill="#e8c48b" /><rect x="6" y="16" width="28" height="29" rx="6" fill="#fff" fillOpacity=".75" /><path d="M6 28h28v11a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z" fill="#e79a4a" /></svg><span><b>{d.item}</b>{d.amount}<small>{d.shop}</small></span></div>
              {d.msg}<small>16:05</small></motion.div>
            <div className="type"><span>{d.write}</span><b><svg viewBox="0 0 24 24"><path d="M3 11.5 21 3l-7.5 18-2.7-7.3z" /></svg></b></div>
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
            {d.more.map(([n, x, m]) => <motion.div layout className="ord mini" key={n}><div className="l1"><b>{n}</b><b>{m}</b></div><p>{x}</p><small>{d.st[2]}, {d.paid.toLowerCase()}</small></motion.div>)}
            <div className="tabs">{d.tabs.map((x, i) => <span key={x} className={i ? "" : "on"}><svg viewBox="0 0 24 24">{[<path key="a" d="M6 3h9l3 3v15H6zM9 10h6M9 14h6" />, <path key="b" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />, <path key="c" d="M5 20v-7M12 20V5M19 20v-10" />][i]}</svg>{x}</span>)}</div>
          </motion.div>
        )}
      </AnimatePresence>
      <i className="bar" />
    </div>
    <img src={`${import.meta.env.BASE_URL}scenes/iphone-orange.svg`} alt="" width="483" height="986" />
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
              <motion.li key={s.h} initial={{ opacity: 0, x: -44 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: i * 0.14, ease: [0.16, 1, 0.3, 1] }}>
                <button aria-pressed={step === i} onClick={() => { setStep(i); setPlay(false); }}>
                  {step === i && <motion.span layoutId="sel" className="sel" transition={{ type: "spring", stiffness: 320, damping: 32 }} />}
                  <span className="tx"><Phrase as="b" key={`t${step === i}`} text={s.t} on={step === i} /><Phrase as="span" key={`d${step === i}`} text={s.d} on={step === i} delay={0.2} /></span>
                  {step === i && run && <motion.i key={step} className="time" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: T / 1000, ease: "linear" }} />}
                </button>
              </motion.li>
            ))}
          </ol>
          {!still && <button className="pp" onClick={() => setPlay(!play)} aria-label={play ? h.pause : h.play}><svg viewBox="0 0 20 20" aria-hidden="true">{play ? <path d="M5 4h3.5v12H5zM11.5 4H15v12h-3.5z" /> : <path d="M6 3.5v13l10-6.5z" />}</svg></button>}
        </div>
        <motion.figure className="demo" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
          <div className="scene"><Screen step={step} d={h.demo} h={h} locale={t.locale} /></div>
        </motion.figure>
      </div>
    </section>
  );
}
