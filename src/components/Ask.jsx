import { useState } from "react";
import { WaButton } from "./ui";

function Choice({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="opts">
        {options.map((o, i) => (
          <label key={o}><input type="radio" name={name} checked={value === i} onChange={() => onChange(i)} /><span>{o}</span></label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Ask({ t, h, contact }) {
  const [need, setNeed] = useState(1);
  const [biz, setBiz] = useState("");
  const [when, setWhen] = useState(0);
  const msg = h.compose(need, biz.trim(), when);
  return (
    <section className="ask" id="contact">
      <div className="wrap">
        <h2>{h.askTitle}</h2>
        <div className="ask-in">
          <form onSubmit={(e) => e.preventDefault()}>
            <Choice legend={h.q1} name="need" options={h.a1} value={need} onChange={setNeed} />
            <label className="txt" htmlFor="biz">{h.q2}<input id="biz" value={biz} maxLength={80} placeholder={h.ph} onChange={(e) => setBiz(e.target.value)} autoComplete="off" /></label>
            <Choice legend={h.q3} name="when" options={h.a3} value={when} onChange={setWhen} />
          </form>
          <div className="preview">
            <b>{h.msgLabel}</b>
            <p aria-live="polite">{msg}</p>
            <WaButton contact={contact} text={msg} newTab={t.newTab}>{h.send}</WaButton>
          </div>
        </div>
      </div>
    </section>
  );
}
