import { WaButton } from "./ui";

export default function Offers({ t, h, contact }) {
  const usd = (n) => `$${n.toLocaleString(t.locale)}`;
  const main = [t.packages[1], t.packages[2]];
  const rest = [
    ...[t.packages[0], t.packages[3]].map((p) => ({ ...p, price: p.price, unit: p.from ? null : h.fixed, msg: t.orderMessage(p.name, p.price, p.from), cta: h.order })),
    ...t.services.map((s) => ({ ...s, unit: h.hour, msg: t.bookMessage(s.name, s.price), cta: h.bookOne })),
  ];
  return (
    <section className="offers" id="services">
      <div className="wrap">
        <div className="head"><h2>{h.servTitle}</h2><p className="lead">{h.servLead}</p></div>
        <div className="main-offers">
          {main.map((p) => (
            <article key={p.name}>
              <h3>{p.name}</h3>
              <p className="price">{usd(p.price)}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <WaButton contact={contact} text={t.orderMessage(p.name, p.price, p.from)} newTab={t.newTab} extra={p.name}>{h.order}</WaButton>
            </article>
          ))}
        </div>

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

        <div className="how">
          <div><h3 className="sub">{h.howTitle}</h3><ol>{t.steps.map((s) => <li key={s}>{s}</li>)}</ol></div>
          <div><h3 className="sub">{h.payTitle}</h3><ul>{t.paymentMethods.map((m) => <li key={m}>{m}</li>)}</ul><p className="note">{t.paymentNote}</p></div>
        </div>
      </div>
    </section>
  );
}
