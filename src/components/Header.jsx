import { useState } from "react";
import { Icon } from "../icons.jsx";

// =========================================================
// HEADER – Logo, Titel, Navigation
// Auf Mobilgeräten klappt die Navigation über einen Toggle auf.
// =========================================================
export default function Header({ onNavigate }) {
  const [open, setOpen] = useState(false);

  const go = (id) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          href="#start"
          className="brand"
          onClick={(e) => { e.preventDefault(); go("start"); }}
          aria-label="Kleiderspenden-Portal Startseite"
        >
          <span className="logo" aria-hidden="true"><Icon.heart /></span>
          Kleiderspenden-Portal
        </a>

        {/* Mobiler Umschalter */}
        <button
          className="nav-toggle"
          aria-label="Navigation öffnen"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon.menu />
        </button>

        {/* Auf Mobil nur sichtbar, wenn geöffnet; ab 641px immer sichtbar (CSS) */}
        {(open || (typeof window !== "undefined" && window.innerWidth > 640)) && (
          <nav className="main-nav" key={String(open)}>
            <a href="#start" onClick={(e) => { e.preventDefault(); go("start"); }}>Start</a>
            <a href="#spenden" onClick={(e) => { e.preventDefault(); go("spenden"); }}>Spende registrieren</a>
            <a href="#uebersicht" onClick={(e) => { e.preventDefault(); go("uebersicht"); }}>Meine Spenden</a>
            <a href="#kontakt" onClick={(e) => { e.preventDefault(); go("kontakt"); }}>Kontakt</a>
          </nav>
        )}
      </div>
    </header>
  );
}
