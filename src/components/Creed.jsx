import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

function W({ p, a, b, children }) {
  const opacity = useTransform(p, [a, b], [0.14, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span> </>;
}
// Phrase qui s'éclaire mot à mot avec le défilement
export default function Creed({ h }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const ws = h.creed.split(" ");
  return <section className="creed"><p className="wrap" ref={ref}>{ws.map((w, i) => <W key={i + w} p={scrollYProgress} a={i / ws.length} b={(i + 1.5) / (ws.length + 1)}>{w}</W>)}</p></section>;
}
