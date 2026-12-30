import { useEffect, useRef, useState } from "react";

// Démonstration : une commande, de l'arrivée à la livraison.
// Se déroule une seule fois quand la section devient visible, puis reste sous le contrôle du visiteur.
export default function Day({ h }) {
  const [step, setStep] = useState(0);
  const touched = useRef(false);
  const ref = useRef(null);
  const d = h.demo;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let ids = [];
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      ids = [1, 2].map((s) => setTimeout(() => { if (!touched.current) setStep(s); }, s * 3800));
    }, { threshold: 0.5 });
    obs.observe(ref.current);
    return () => { obs.disconnect(); ids.forEach(clearTimeout); };
  }, []);

  const pick = (i) => { touched.current = true; setStep(i); };

  return (
    <section className="day">
      <div className="wrap day-in" ref={ref}>
        <div>
          <h2>{h.dayTitle}</h2>
          <p className="lead">{h.dayLead}</p>
          <ol>
            {h.day.map((s, i) => (
              <li key={s.h}>
                <button aria-pressed={step === i} onClick={() => pick(i)}>
                  <time>{s.h}</time><span><b>{s.t}</b><span>{s.d}</span></span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <figure className="demo">
          <div className={`phone s${step}`} aria-hidden="true">
            <div className="stat"><span>{h.day[step].h}</span><i /><svg viewBox="0 0 44 12"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z" /><rect x="24" y="1" width="17" height="10" rx="3" fill="none" stroke="currentColor" /><rect x="26" y="3" width="11" height="6" rx="1.5" /></svg></div>
            {step === 0 ? (
              <div className="chat" key="c">
                <div className="who"><b>G</b><span>{d.contact}<small>{d.online}</small></span></div>
                <p className="in">{d.msg}<small>16:05</small></p>
              </div>
            ) : (
              <div className="app" key="a">
                <strong className="ttl">{d.app}</strong>
                <div className="tot"><b key={step}>{step === 2 ? d.after : d.before}</b><span>{d.total}</span></div>
                <div className="ord">
                  <div className="l1"><b>{d.contact}</b><b>{d.amount}</b></div>
                  <p>{d.item}</p><small>{d.meta}</small>
                  <div className="tags">{d.st.map((s, i) => <span key={s} className={(step === 2 ? 2 : 0) === i ? "on" : ""}>{s}</span>)}<span className={step === 2 ? "on paid" : ""}>{d.paid}</span></div>
                </div>
                {step === 1 && <p className="out">{d.reply}<small>16:06</small></p>}
              </div>
            )}
          </div>
          <figcaption>{d.note}</figcaption>
        </figure>
      </div>
    </section>
  );
}
