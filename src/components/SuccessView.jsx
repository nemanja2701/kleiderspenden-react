import { Icon } from "../icons.jsx";

// =========================================================
// ERFOLGSSEITE / BESTÄTIGUNG
// Zeigt: Art der Kleidung, Krisengebiet, Ort, Datum + Uhrzeit
// =========================================================
export default function SuccessView({ donation, onNew }) {
  // Datum/Uhrzeit hübsch formatiert (deutsch)
  const dt = new Date(donation.createdAt).toLocaleString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section id="spenden">
      <h2 className="section-title sr-only">Bestätigung</h2>
      <div className="card success">
        <div className="check" aria-hidden="true"><Icon.check /></div>
        <h2 style={{ margin: "0 0 8px", fontSize: 28, letterSpacing: "-0.02em" }}>Vielen Dank!</h2>
        <p style={{ color: "var(--text-2)", margin: 0, fontSize: 17 }}>
          Deine Kleiderspende wurde erfolgreich registriert.
        </p>

        <div className="summary-list">
          <div className="row"><span className="k">Art der Kleidung</span><span className="v">{donation.clothingType}</span></div>
          <div className="row"><span className="k">Krisengebiet</span><span className="v">{donation.crisisRegion}</span></div>
          <div className="row"><span className="k">Ort</span><span className="v">{donation.location}</span></div>
          <div className="row"><span className="k">Datum &amp; Uhrzeit</span><span className="v">{dt}</span></div>
        </div>

        <button className="btn btn-primary" style={{ marginTop: 28 }} onClick={onNew}>
          Weitere Spende registrieren
        </button>
      </div>
    </section>
  );
}
