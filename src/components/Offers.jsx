import { motion } from "motion/react";
import Words from "./Words";
import { WaButton } from "./ui";
const enter = { initial: { opacity: 0, y: 70, rotate: 1.5 }, whileInView: { opacity: 1, y: 0, rotate: 0 }, viewport: { once: true, amount: 0.2 }, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } };

export default function Offers({ t, h, contact }) {
  const usd = (n) => `$${n.toLocaleString(t.locale)}`;
  const rest = [
    ...[t.packages[0], t.packages[3]].map((p) => ({ ...p, unit: p.from ? null : h.fixed, msg: t.orderMessage(p.name, p.price, p.from), cta: h.order })),
    ...t.services.map((s) => ({ ...s, unit: h.hour, msg: t.bookMessage(s.name, s.price), cta: h.bookOne })),
  ];
  return (
    <section className="offers" id="services" data-nav="services">
      <div className="wrap off-in">
        <div className="off-l">
          <Words lines={h.servTitle} />
          <p className="lead">{h.servLead}</p>
          <h3>{h.payTitle}</h3>
          <ul className="pays">{t.paymentMethods.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
        <div className="tickets">
          {[t.packages[1], t.packages[2]].map((p, i) => (
            <motion.article key={p.name} className={i ? "tk dark" : "tk"} {...enter}>
              <header><h3>{p.name}</h3><p>{usd(p.price)}</p></header>
              <ul>{p.items.map((x) => <li key={x}><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" /></svg>{x}</li>)}</ul>
              <WaButton contact={contact} text={t.orderMessage(p.name, p.price, p.from)} newTab={t.newTab} extra={p.name} className={i ? "btn plain" : "btn"}>{h.order}</WaButton>
            </motion.article>
          ))}
        </div>
      </div>
      <div className="wrap">
        <h3 className="sub">{h.otherTitle}</h3>
        <ul className="rows">
          {rest.map((r) => (
            <li key={r.name}>
              <div><b>{r.name}</b><p>{r.items.join(", ")}</p></div>
              <p className="cost">{r.from && <small>{h.from} </small>}<b>{usd(r.price)}</b>{r.unit && <small> {r.unit}</small>}</p>
              <WaButton className="btn ghost small" contact={contact} text={r.msg} newTab={t.newTab} extra={r.name}>{r.cta}</WaButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
