import { Icon } from "../icons.jsx";
import { OFFICE } from "../config.js";

// =========================================================
// KONTAKT
// =========================================================
export default function Contact() {
  return (
    <section id="kontakt">
      <h2 className="section-title">Kontakt</h2>
      <p className="section-sub">Fragen zur Spende? Wir helfen gerne weiter.</p>
      <div className="card">
        <div className="contact-grid">
          <div className="c-item">
            <span className="ic"><Icon.pin /></span>
            <div><div className="lbl">Geschäftsstelle</div><div className="val">{OFFICE.address}</div></div>
          </div>
          <div className="c-item">
            <span className="ic"><Icon.mail /></span>
            <div><div className="lbl">E-Mail</div><div className="val">{OFFICE.email}</div></div>
          </div>
          <div className="c-item">
            <span className="ic"><Icon.phone /></span>
            <div><div className="lbl">Telefon</div><div className="val">{OFFICE.phone}</div></div>
          </div>
          <div className="c-item">
            <span className="ic"><Icon.clock /></span>
            <div><div className="lbl">Öffnungszeiten</div><div className="val">{OFFICE.hours}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
