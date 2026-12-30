import { useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import Words from "./Words";
import { WaButton } from "./ui";
const B = import.meta.env.BASE_URL;
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (v) => v * v * (3 - 2 * v);

// Places des six projets derrière la colline : centre (fraction de la largeur), hauteur (fraction de la carte), angle
const WIDE = [[0.085, 0.02, -6], [0.25, -0.1, 3], [0.417, 0.04, -3], [0.583, 0.02, 4], [0.75, -0.12, -3], [0.915, 0.0, 6]];
const PHONE = [[0.17, 0.02, -6], [0.6, -0.08, 4], [1.03, 0.04, -4], [1.4, 0, 3], [1.8, 0, -3], [2.2, 0, 4]];

function Card({ w, i, geo, y, rise, still }) {
  // 0 : debout derrière la colline ; 1 : rangé dans la grille
  const p = useTransform(y, (v) => (still || !geo ? 1 : ease(clamp((v / geo.H - 0.02 - i * 0.025) / 0.62))));
  const g = geo?.cards[i];
  const mix = (a) => (g ? (1 - p.get()) * a : 0);
  const x = useTransform([p, rise], () => mix(g?.dx));
  const ty = useTransform([p, rise], () => mix((g?.dy ?? 0) + (1 - rise.get()) * (g?.h ?? 0) * 1.5));
  const scale = useTransform(p, (v) => (g ? g.s + (1 - g.s) * v : 1));
  const rotate = useTransform(p, (v) => (g ? g.r * (1 - v) : 0));
  const cap = useTransform(p, [0.75, 1], [0, 1]);
  return (
    <li>
      <motion.div className="card" style={{ x, y: ty, scale, rotate }}>
        <div className="shot"><img src={w.img} alt={w.name} width="1400" height="933" /></div>
        <motion.div className="cap" style={{ opacity: cap }}><h3>{w.name}</h3><p>{w.text}</p></motion.div>
      </motion.div>
    </li>
  );
}

export default function Stage({ t, h, contact }) {
  const stage = useRef(null), hero = useRef(null), grid = useRef(null);
  const [geo, setGeo] = useState(null);
  const still = useReducedMotion();
  const { scrollY } = useScroll();
  const rise = useMotionValue(0);

  useLayoutEffect(() => {
    const measure = () => {
      const S = stage.current.getBoundingClientRect(), H = hero.current.offsetHeight, W = S.width;
      const phone = W < 760, slots = phone ? PHONE : WIDE, cw = phone ? W * 0.46 : W * 0.158;
      const imgH = Math.max(H, W / 1.6), ground = H - imgH * 0.27;
      const cards = [...grid.current.children].map((li, i) => {
        const r = li.getBoundingClientRect(), sh = r.width * (933 / 1400), [cx, cy, rot] = slots[i], ch = cw * (933 / 1400);
        return { dx: cx * W - (r.left - S.left + r.width / 2), dy: ground + ch * ((phone ? 0.24 : 0.2) + cy) - (r.top - S.top + sh / 2), s: cw / r.width, r: rot, h: ch };
      });
      setGeo({ H, cards });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage.current);
    const a = animate(rise, 1, { duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] });
    return () => { ro.disconnect(); a.stop(); };
  }, [rise]);

  const at = (a, b, from, to) => (v) => { const k = clamp((v / (geo?.H ?? 800) - a) / (b - a)); return from + (to - from) * k; };
  const op = useTransform(scrollY, at(0.05, 0.36, 1, 0));
  const blur = useTransform(scrollY, (v) => `blur(${at(0.05, 0.36, 0, 16)(v)}px)`);
  const up = useTransform(scrollY, at(0, 0.5, 0, -70));
  const sky = useTransform(scrollY, at(0, 1, 0, 90));
  const hill = useTransform(scrollY, at(0.1, 0.42, 1, 0));

  return (
    <div className="stage" ref={stage}>
      <section className="hero" id="top" data-nav="top" ref={hero}>
        <div className="land"><motion.img style={still ? {} : { y: sky }} src={`${B}scenes/jour.webp`} srcSet={`${B}scenes/jour-1400.webp 1400w, ${B}scenes/jour.webp 2400w`} sizes="max(100vw, 160vh)" alt="" fetchPriority="high" /></div>
        <motion.div className="wrap hero-text" style={still ? {} : { opacity: op, filter: blur, y: up }}>
          <Words as="h1" lines={h.title} now delay={0.1} />
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }}>{h.lead}</motion.p>
          <motion.div className="acts" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }}>
            <WaButton contact={contact} text={t.whatsappHello} newTab={t.newTab}>{h.write}</WaButton>
            <a className="btn plain" href="#projects">{h.seeWork}</a>
          </motion.div>
        </motion.div>
      </section>

      <motion.div className="land hill" style={{ opacity: hill }} aria-hidden="true"><motion.img style={still ? {} : { y: sky }} src={`${B}scenes/jour-g.webp`} alt="" /></motion.div>

      <section className="work" id="projects" data-nav="projects">
        <div className="trades" aria-hidden="true"><div>{[0, 1].map((k) => <p key={k}>{h.trades.map((x) => <span key={x}>{x}</span>)}</p>)}</div></div>
        <div className="wrap">
          <Words lines={h.workTitle} />
          <ul className="grid" ref={grid}>{h.work.map((w, i) => <Card key={w.id} {...{ w, i, geo, rise, still }} y={scrollY} />)}</ul>
          <p className="note">{h.workNote}</p>
        </div>
      </section>
    </div>
  );
}
