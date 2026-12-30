const B = import.meta.env.BASE_URL;

export default function Evening({ t, h, contact }) {
  return (
    <footer className="evening">
      <img className="sky" src={`${B}scenes/soir.webp`} alt="" loading="lazy" />
      <div className="wrap eve-in">
        <h2>{h.endTitle}</h2>
        <dl>
          <div><dt>{h.phone}</dt><dd><a href={`tel:+${contact.whatsapp}`}>{contact.phone}</a></dd></div>
          <div><dt>{h.mail}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          <div><dt>{h.where}</dt><dd>{contact.location.replaceAll(" · ", ", ")}</dd></div>
        </dl>
      </div>
      <p className="word" aria-hidden="true">Nation5</p>
      <img className="grass" src={`${B}scenes/herbe.webp`} alt="" loading="lazy" />
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} Nation5. {h.rights}</span>
        <span><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={contact.github} target="_blank" rel="noreferrer">GitHub</a></span>
      </div>
    </footer>
  );
}
