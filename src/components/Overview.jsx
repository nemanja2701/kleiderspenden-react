import { Icon } from "../icons.jsx";

// =========================================================
// ÜBERSICHT – in LocalStorage gespeicherte Spenden (Bonus)
// =========================================================
export default function Overview({ donations, onClear }) {
  return (
    <section id="uebersicht">
      <div className="overview-head">
        <div>
          <h2 className="section-title" style={{ marginBottom: 4 }}>Meine Spenden</h2>
          <p className="section-sub" style={{ marginBottom: 0 }}>
            Lokal in diesem Browser gespeichert ({donations.length}).
          </p>
        </div>
        {donations.length > 0 && (
          <button className="link-btn" onClick={onClear} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Icon.trash style={{ width: 16, height: 16 }} /> Alle löschen
          </button>
        )}
      </div>

      {donations.length === 0 ? (
        <div className="empty">
          Noch keine Spenden registriert. Deine registrierten Spenden erscheinen hier.
        </div>
      ) : (
        <div className="donation-grid">
          {donations.slice().reverse().map((d) => {
            const dt = new Date(d.createdAt).toLocaleString("de-DE", {
              day: "2-digit",
              month: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            });
            return (
              <div className="donation-item" key={d.id}>
                <span className="tag">
                  <Icon.globe style={{ width: 13, height: 13 }} /> {d.crisisRegion}
                </span>
                <h4>{d.clothingType}</h4>
                <p className="meta" style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  {d.method === "office"
                    ? <Icon.store style={{ width: 14, height: 14 }} />
                    : <Icon.truck style={{ width: 14, height: 14 }} />}
                  {d.location}
                </p>
                <p className="meta" style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <Icon.clock style={{ width: 14, height: 14 }} /> {dt}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
