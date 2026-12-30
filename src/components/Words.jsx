import { motion } from "motion/react";

const word = { off: { opacity: 0, filter: "blur(12px)", y: "0.35em" }, on: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } } };

// Titre qui apparaît mot par mot. `lines` : une ou deux phrases, la seconde prend la couleur d'accent.
export default function Words({ as = "h2", lines, now, delay = 0, className }) {
  const Tag = motion[as];
  const trigger = now ? { animate: "on" } : { whileInView: "on", viewport: { once: true, margin: "0px 0px -12% 0px" } };
  return (
    <Tag className={className} initial="off" {...trigger} transition={{ staggerChildren: 0.055, delayChildren: delay }}>
      {lines.map((l, i) => (
        <span className={i ? "line two" : "line"} key={l}>
          {l.split(" ").map((w, k) => <span key={k}><motion.span className="w" variants={word}>{w}</motion.span> </span>)}
        </span>
      ))}
    </Tag>
  );
}
