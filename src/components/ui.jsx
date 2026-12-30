import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { waLink } from "./whatsapp";

export function Logo() {
  return (
    <svg className="logo" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d="M4 96V4A44 44 0 0 1 48 48V96Z" /><path d="M96 4V96A44 44 0 0 1 52 52V4Z" />
    </svg>
  );
}

// Bouton WhatsApp : ouvre la conversation avec un message déjà rédigé
export function WaButton({ contact, text, children, className = "btn", newTab, extra }) {
  return (
    <a className={className} href={waLink(contact.whatsapp, text)} target="_blank" rel="noreferrer">
      <FontAwesomeIcon icon={faWhatsapp} aria-hidden="true" />
      <span>{children}</span>
      <span className="sr">{extra ? ` : ${extra}` : ""} ({newTab})</span>
    </a>
  );
}
