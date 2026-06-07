import { Icon } from "../icons.jsx";
import { OFFICE, CRISIS_REGIONS } from "../config.js";

// =========================================================
// HERO / EINFÜHRUNGSTEXT über das Projekt
// =========================================================
export default function Hero({ onStart }) {
  return (
    <section id="start" className="hero">
      <h1>Deine Kleidung.<br />Deine Entscheidung.</h1>
      <p className="lead">
        Spende gut erhaltene Kleidung an Menschen in Krisenregionen – und bestimme
        selbst, wohin deine Hilfe geht. Schnell, transparent und kostenlos.
      </p>
      <div className="cta">
        <button className="btn btn-primary" onClick={onStart}>Spende registrieren</button>
        <a className="btn btn-secondary" href="#kontakt">Mehr erfahren</a>
      </div>
      <div className="pill-stat">
        <span className="stat">
          <Icon.globe style={{ width: 16, height: 16 }} />
          <span><b>{CRISIS_REGIONS.length}</b> Krisenregionen</span>
        </span>
        <span className="stat">
          <Icon.store style={{ width: 16, height: 16 }} />
          <span>Geschäftsstelle <b>{OFFICE.city}</b></span>
        </span>
        <span className="stat">
          <Icon.heart style={{ width: 14, height: 14 }} />
          <span>Gemeinnützig &amp; lokal</span>
        </span>
      </div>
    </section>
  );
}
