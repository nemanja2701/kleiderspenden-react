import { useState, useRef } from "react";
import { Icon } from "../icons.jsx";
import { OFFICE, CRISIS_REGIONS, CLOTHING_TYPES } from "../config.js";

// =========================================================
// SPENDENFORMULAR
// - Übergabeart (Segmented Control): Geschäftsstelle | Abholung
// - Bei "Abholung": zusätzliche Adressfelder + PLZ-Prüfung (20xxx)
// - Validierung: Pflichtfelder + PLZ-Region
// =========================================================
export default function DonationForm({ onSuccess }) {
  const [method, setMethod] = useState("office"); // "office" | "pickup"
  const [form, setForm] = useState({
    clothingType: "",
    crisisRegion: "",
    street: "",
    plz: "",
    city: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const firstErrorRef = useRef(null);

  // Generischer Feld-Handler: Wert setzen und ggf. Fehler des Feldes entfernen
  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => {
      const n = { ...e };
      delete n[name];
      return n;
    });
  };

  // Beim Wechsel der Übergabeart die Adressfehler zurücksetzen
  const changeMethod = (m) => {
    setMethod(m);
    setErrors((e) => {
      const n = { ...e };
      ["street", "plz", "city"].forEach((k) => delete n[k]);
      return n;
    });
  };

  // ---------- Validierung ----------
  const validate = () => {
    const e = {};
    if (!form.clothingType) e.clothingType = "Bitte wähle die Art der Kleidung.";
    if (!form.crisisRegion) e.crisisRegion = "Bitte wähle ein Krisengebiet.";

    if (method === "pickup") {
      if (!form.street.trim()) e.street = "Bitte gib Straße und Hausnummer an.";
      if (!form.city.trim()) e.city = "Bitte gib die Stadt an.";
      if (!form.plz.trim()) {
        e.plz = "Bitte gib die Postleitzahl an.";
      } else if (!/^\d{5}$/.test(form.plz.trim())) {
        e.plz = "Die PLZ muss aus 5 Ziffern bestehen.";
      } else if (!form.plz.trim().startsWith(OFFICE.plzPrefix)) {
        // Kernregel: erste zwei Ziffern müssen zur Geschäftsstelle passen
        e.plz = `Abholung nur in der Region ${OFFICE.city} möglich (PLZ ${OFFICE.plzPrefix}xxx).`;
      }
    }
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      // Fokus auf das erste fehlerhafte Feld (Barrierefreiheit)
      if (firstErrorRef.current) firstErrorRef.current.focus();
      return;
    }
    setSubmitting(true);
    // Datensatz zusammenbauen
    const donation = {
      id: Date.now(),
      clothingType: form.clothingType,
      crisisRegion: form.crisisRegion,
      method,
      location:
        method === "office"
          ? "Geschäftsstelle " + OFFICE.city
          : `${form.street}, ${form.plz} ${form.city}`,
      createdAt: new Date().toISOString(),
    };
    // kurze Verzögerung simuliert "Senden" und zeigt den Ladezustand am Button
    setTimeout(() => {
      setSubmitting(false);
      onSuccess(donation);
    }, 500);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section id="spenden">
      <h2 className="section-title">Kleiderspende registrieren</h2>
      <p className="section-sub">Wähle, wie du deine Spende übergeben möchtest.</p>

      <div className="card">
        <form onSubmit={handleSubmit} noValidate>
          {/* Sammel-Fehlermeldung (aria-live für Screenreader) */}
          {errorCount > 0 && (
            <div className="error-summary" role="alert" aria-live="assertive">
              Bitte korrigiere{" "}
              {errorCount === 1 ? "das markierte Feld" : `die ${errorCount} markierten Felder`}.
            </div>
          )}

          {/* Übergabeart als Segmented Control */}
          <div className="field">
            <label id="method-label">
              Übergabeart <span className="req">*</span>
            </label>
            <div className="segmented" role="group" aria-labelledby="method-label">
              <button type="button" aria-pressed={method === "office"} onClick={() => changeMethod("office")}>
                <Icon.store /> Geschäftsstelle
              </button>
              <button type="button" aria-pressed={method === "pickup"} onClick={() => changeMethod("pickup")}>
                <Icon.truck /> Abholung
              </button>
            </div>
          </div>

          {/* Art der Kleidung */}
          <div className="field">
            <label htmlFor="clothingType">
              Art der Kleidung <span className="req">*</span>
            </label>
            <select
              id="clothingType"
              value={form.clothingType}
              aria-invalid={!!errors.clothingType}
              ref={errors.clothingType ? firstErrorRef : null}
              onChange={(e) => setField("clothingType", e.target.value)}
            >
              <option value="">Bitte auswählen …</option>
              {CLOTHING_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.clothingType && (
              <p className="error"><Icon.alert /> {errors.clothingType}</p>
            )}
          </div>

          {/* Krisengebiet */}
          <div className="field">
            <label htmlFor="crisisRegion">
              Krisengebiet <span className="req">*</span>
            </label>
            <select
              id="crisisRegion"
              value={form.crisisRegion}
              aria-invalid={!!errors.crisisRegion}
              ref={!errors.clothingType && errors.crisisRegion ? firstErrorRef : null}
              onChange={(e) => setField("crisisRegion", e.target.value)}
            >
              <option value="">Bitte auswählen …</option>
              {CRISIS_REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            {errors.crisisRegion && (
              <p className="error"><Icon.alert /> {errors.crisisRegion}</p>
            )}
            <p className="hint">Du entscheidest selbst, in welche Region deine Spende geht.</p>
          </div>

          {/* Adressfelder NUR bei Abholung – mit Einblend-Animation */}
          {method === "pickup" && (
            <div className="reveal">
              <div className="field">
                <label htmlFor="street">
                  Straße &amp; Hausnummer <span className="req">*</span>
                </label>
                <input
                  id="street"
                  type="text"
                  autoComplete="street-address"
                  value={form.street}
                  aria-invalid={!!errors.street}
                  onChange={(e) => setField("street", e.target.value)}
                  placeholder="z. B. Musterweg 5"
                />
                {errors.street && <p className="error"><Icon.alert /> {errors.street}</p>}
              </div>

              <div className="grid-2">
                <div className="field">
                  <label htmlFor="plz">
                    Postleitzahl <span className="req">*</span>
                  </label>
                  <input
                    id="plz"
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    autoComplete="postal-code"
                    value={form.plz}
                    aria-invalid={!!errors.plz}
                    onChange={(e) => setField("plz", e.target.value.replace(/\D/g, ""))}
                    placeholder={OFFICE.plzPrefix + "095"}
                  />
                  {errors.plz ? (
                    <p className="error"><Icon.alert /> {errors.plz}</p>
                  ) : (
                    <p className="hint">Nur Region {OFFICE.city} ({OFFICE.plzPrefix}xxx).</p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="city">
                    Stadt <span className="req">*</span>
                  </label>
                  <input
                    id="city"
                    type="text"
                    autoComplete="address-level2"
                    value={form.city}
                    aria-invalid={!!errors.city}
                    onChange={(e) => setField("city", e.target.value)}
                    placeholder={OFFICE.city}
                  />
                  {errors.city && <p className="error"><Icon.alert /> {errors.city}</p>}
                </div>
              </div>
            </div>
          )}

          {/* Hinweis bei Geschäftsstellen-Übergabe */}
          {method === "office" && (
            <div className="field reveal">
              <p className="hint" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Icon.pin style={{ width: 16, height: 16, color: "var(--blue)" }} />
                Abgabe an: {OFFICE.address}
              </p>
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: 8 }}
            disabled={submitting}
          >
            {submitting ? "Wird gesendet …" : "Spende registrieren"}
          </button>
        </form>
      </div>
    </section>
  );
}
