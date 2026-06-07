import { useState } from "react";
import { OFFICE } from "../config.js";

// =========================================================
// FOOTER – Impressum / Datenschutz / Copyright
// Impressum und Datenschutz sind aufklappbar: ein Klick blendet
// (fiktiven) Rechtstext ein. "Kontakt" scrollt zum Kontaktbereich.
// =========================================================
export default function Footer() {
  const year = new Date().getFullYear();

  // Welches Panel ist offen? null = keins, sonst "impressum" | "datenschutz"
  const [openPanel, setOpenPanel] = useState(null);

  // Klick auf einen Footer-Link: gleiches Panel zu, anderes auf (Toggle)
  const toggle = (panel) => setOpenPanel((cur) => (cur === panel ? null : panel));

  const scrollToContact = () => {
    const el = document.getElementById("kontakt");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-links">
          <button
            type="button"
            className="footer-link-btn"
            aria-expanded={openPanel === "impressum"}
            onClick={() => toggle("impressum")}
          >
            Impressum
          </button>
          <button
            type="button"
            className="footer-link-btn"
            aria-expanded={openPanel === "datenschutz"}
            onClick={() => toggle("datenschutz")}
          >
            Datenschutz
          </button>
          <button type="button" className="footer-link-btn" onClick={scrollToContact}>
            Kontakt
          </button>
        </div>

        {/* Aufklappbares Impressum (fiktiv) */}
        {openPanel === "impressum" && (
          <div className="legal-panel reveal" role="region" aria-label="Impressum">
            <h3>Impressum</h3>
            <p><strong>Angaben gemäß § 5 TMG (fiktives Beispiel)</strong></p>
            <p>
              Kleiderspenden-Portal e. V.<br />
              {OFFICE.address}<br />
              Deutschland
            </p>
            <p>
              <strong>Vertreten durch den Vorstand:</strong><br />
              Maria Beispiel (1. Vorsitzende)<br />
              Thomas Muster (2. Vorsitzender)
            </p>
            <p>
              <strong>Kontakt:</strong><br />
              Telefon: {OFFICE.phone}<br />
              E-Mail: {OFFICE.email}
            </p>
            <p>
              <strong>Registereintrag:</strong><br />
              Eintragung im Vereinsregister.<br />
              Registergericht: Amtsgericht {OFFICE.city}<br />
              Registernummer: VR 00000
            </p>
            <p>
              <strong>Umsatzsteuer-ID:</strong><br />
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a UStG: DE000000000
            </p>
            <p>
              <strong>Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV):</strong><br />
              Maria Beispiel, Anschrift wie oben.
            </p>
            <p className="legal-note">
              Hinweis: Sämtliche Angaben sind frei erfunden und dienen ausschließlich
              Demonstrationszwecken.
            </p>
          </div>
        )}

        {/* Aufklappbarer Datenschutz (fiktiv) */}
        {openPanel === "datenschutz" && (
          <div className="legal-panel reveal" role="region" aria-label="Datenschutzerklärung">
            <h3>Datenschutzerklärung</h3>
            <p><strong>1. Datenschutz auf einen Blick (fiktives Beispiel)</strong></p>
            <p>
              Der Schutz deiner persönlichen Daten ist uns wichtig. Diese Erklärung
              informiert dich darüber, welche Daten beim Besuch dieses Portals erhoben
              werden und wie wir damit umgehen.
            </p>
            <p><strong>2. Verantwortliche Stelle</strong></p>
            <p>
              Kleiderspenden-Portal e. V., {OFFICE.address}.<br />
              E-Mail: {OFFICE.email}
            </p>
            <p><strong>3. Erhebung und Speicherung</strong></p>
            <p>
              Die im Spendenformular eingegebenen Angaben (Art der Kleidung,
              Krisengebiet sowie ggf. Adresse für die Abholung) werden in dieser Demo
              ausschließlich lokal in deinem Browser (LocalStorage) gespeichert. Es
              findet keine Übertragung an einen Server und keine Weitergabe an Dritte
              statt.
            </p>
            <p><strong>4. Deine Rechte</strong></p>
            <p>
              Du hast jederzeit das Recht auf Auskunft, Berichtigung, Löschung und
              Einschränkung der Verarbeitung deiner Daten. Die lokal gespeicherten
              Daten kannst du über „Alle löschen" im Bereich „Meine Spenden" jederzeit
              selbst entfernen.
            </p>
            <p><strong>5. Cookies &amp; Tracking</strong></p>
            <p>
              Dieses Portal verwendet keine Cookies und kein Tracking. Es werden keine
              Nutzungsdaten zu Analysezwecken erhoben.
            </p>
            <p className="legal-note">
              Hinweis: Dieser Text ist frei erfunden und ersetzt keine rechtsgültige
              Datenschutzerklärung.
            </p>
          </div>
        )}

        <p style={{ marginTop: 18 }}>
          © {year} Kleiderspenden-Portal e. V. · Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
