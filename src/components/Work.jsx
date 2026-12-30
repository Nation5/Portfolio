export default function Work({ t, h }) {
  const field = [{ title: t.featured.name, text: t.featured.text, tools: t.featured.tools }, ...t.projects];
  return (
    <section className="work" id="projects">
      <div className="wrap">
        <h2>{h.workTitle}</h2>
        <div className="works">
          {h.work.map((w) => (
            <article key={w.name}>
              <img src={w.img} alt={w.alt} width="1500" height="1000" loading="lazy" />
              <div><h3>{w.name}</h3><p>{w.text}</p></div>
            </article>
          ))}
        </div>
        <p className="note">{h.workNote}</p>

        <h3 className="sub">{h.alsoTitle}</h3>
        <dl className="field">
          {field.map((p) => (
            <div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>
          ))}
        </dl>
        <p className="note">{t.projectsNote}</p>
      </div>
    </section>
  );
}
