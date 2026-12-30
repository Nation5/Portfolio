import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Words from "./Words";
import { WaButton } from "./ui";
const B = import.meta.env.BASE_URL;

export default function Evening({ t, h, contact }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0.35, 1], ["75%", "0%"]);
  return (
    <footer className="evening" ref={ref}>
      <img className="sky" src={`${B}scenes/soir.webp`} alt="" loading="lazy" />
      <div className="wrap eve-in">
        <div className="eve-top"><Words lines={h.endTitle} /><WaButton contact={contact} text={t.whatsappHello} newTab={t.newTab}>{h.write}</WaButton></div>
        <dl>
          <div><dt>{h.phone}</dt><dd><a href={`tel:+${contact.whatsapp}`}>{contact.phone}</a></dd></div>
          <div><dt>{h.mail}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          <div><dt>{h.where}</dt><dd>{contact.location.replaceAll(" · ", ", ")}</dd></div>
          <div><dt>{h.links}</dt><dd><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>, <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a></dd></div>
        </dl>
      </div>
      <motion.p className="word" aria-hidden="true" style={still ? {} : { y }}>Nation5</motion.p>
      <img className="grass" src={`${B}scenes/herbe.webp`} alt="" loading="lazy" />
      <p className="wrap legal">© {new Date().getFullYear()} Nation5. {h.rights} <span className="made">{h.made} <svg viewBox="0 0 24 24" role="img" aria-label={h.love}><path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.400-9 12-9 12z" /></svg></span></p>
    </footer>
  );
}
