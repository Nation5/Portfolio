export default function About({ t, h, contact }) {
  return (
    <section className="about" id="about">
      <div className="wrap about-in">
        <img src={contact.photo} alt={h.photoAlt} width="600" height="600" loading="lazy" />
        <div>
          <h2>{h.aboutTitle}</h2>
          {h.about.map((p) => <p key={p}>{p}</p>)}
        </div>
      </div>
      <div className="wrap">
        <h3 className="sub">{h.skillsTitle}</h3>
        <div className="skills">
          {t.expertise.map((e) => (
            <details key={e.title} name="skills">
              <summary>{e.title}</summary>
              <p>{e.text}</p><p className="note">{e.tools.join(", ")}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
