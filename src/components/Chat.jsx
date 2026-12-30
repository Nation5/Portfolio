import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Words from "./Words";
import { WaButton } from "./ui";
const spring = { type: "spring", stiffness: 320, damping: 28 };

export default function Chat({ t, h, contact }) {
  const c = h.chat;
  const [log, setLog] = useState([{ me: false, text: c.hello }]);
  const [stage, setStage] = useState("need");
  const [busy, setBusy] = useState(false);
  const [ans, setAns] = useState({});
  const [txt, setTxt] = useState("");
  const box = useRef(null), timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" }); }, [log, busy, stage]);

  // Le visiteur parle, puis Nation5 « écrit » et répond
  const say = (mine, reply, next, extra) => {
    setLog((l) => [...l, { me: true, text: mine }]);
    setBusy(true);
    timer.current = setTimeout(() => {
      setLog((l) => [...l, { me: false, text: reply }]);
      if (extra) setAns((a) => ({ ...a, ...extra }));
      setStage(next); setBusy(false);
    }, 900 + Math.min(900, reply.length * 7));
  };
  const need = (i) => say(c.needs[i], c.biz, "biz", { need: i });
  const biz = (b) => { if (b.trim()) { say(b.trim(), c.when, "when", { biz: b.trim() }); setTxt(""); } };
  const reset = () => { clearTimeout(timer.current); setBusy(false); setAns({}); setStage("need"); setLog([{ me: false, text: c.hello }]); };

  const opts = {
    need: [...c.needs.map((x, i) => [x, () => need(i)]), [c.ask, () => say(c.ask, c.faqIntro, "faq")]],
    biz: c.bizs.map((x) => [x, () => biz(x)]),
    when: c.whens.map((x, i) => [x, () => say(x, c.done, "done", { when: i })]),
    faq: [...c.faq.map(([q, a]) => [q, () => say(q, a, "faq")]), [c.project, () => say(c.project, c.hello, "need")]],
    done: [],
  }[stage];
  const msg = stage === "done" ? h.compose(ans.need, ans.biz, ans.when) : "";

  return (
    <section className="ask" id="contact" data-nav="contact">
      <div className="wrap ask-in">
        <div className="ask-l">
          <Words lines={h.chatTitle} />
          <p className="lead">{h.chatLead}</p>
          <div className="me3"><img src={contact.photo} alt="" width="600" height="600" loading="lazy" /><p><b>Nation5</b><span>{t.role}</span></p></div>
        </div>
        <motion.div className="box" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <div className="log" ref={box} role="log" aria-live="polite" tabIndex={0} aria-label={h.chatTitle.join(" ")} data-lenis-prevent>
            {log.map((m, i) => <motion.p key={i} className={m.me ? "me" : ""} initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={spring}>{m.text}</motion.p>)}
            {msg && <motion.p className="msg" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 }}>{msg}</motion.p>}
            {busy && <p className="dots"><i /><i /><i /><span className="sr">{c.typing}</span></p>}
          </div>
          <div className="reply">
            <AnimatePresence mode="wait">
              {!busy && (
                <motion.div key={stage + log.length} className="opts" initial="off" animate="on" exit={{ opacity: 0 }} transition={{ staggerChildren: 0.05 }}>
                  {opts.map(([x, go]) => <motion.button key={x} onClick={go} variants={{ off: { opacity: 0, y: 12 }, on: { opacity: 1, y: 0 } }}>{x}</motion.button>)}
                  {stage === "done" && <WaButton contact={contact} text={msg} newTab={t.newTab}>{h.send}</WaButton>}
                  {log.length > 1 && stage !== "biz" && <button className="again" onClick={reset}>{c.again}</button>}
                </motion.div>
              )}
            </AnimatePresence>
            {stage === "biz" && !busy && (
              <form onSubmit={(e) => { e.preventDefault(); biz(txt); }}>
                <input id="biz" value={txt} maxLength={80} onChange={(e) => setTxt(e.target.value)} placeholder={c.ph} aria-label={c.biz} autoComplete="off" />
                <button className="btn small">{c.ok}</button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
