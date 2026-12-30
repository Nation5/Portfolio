import { WaButton } from "./ui";
const B = import.meta.env.BASE_URL;

export default function Hero({ t, h, contact }) {
  return (
    <section className="hero" id="top">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet={`${B}scenes/hero-m.webp`} />
        <img className="hero-img" src={`${B}scenes/hero.webp`} srcSet={`${B}scenes/hero-1400.webp 1400w, ${B}scenes/hero.webp 2400w`} sizes="max(100vw, 160vh)" alt={h.heroAlt} fetchPriority="high" />
      </picture>
      <div className="wrap hero-text">
        <h1>{h.title.map((l) => <span key={l}>{l} </span>)}</h1>
        <p>{h.lead}</p>
        <div className="acts">
          <WaButton contact={contact} text={t.whatsappHello} newTab={t.newTab}>{h.write}</WaButton>
          <a className="btn plain" href="#projects">{h.seeWork}</a>
        </div>
      </div>
    </section>
  );
}
