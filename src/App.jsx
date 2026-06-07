import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import DonationForm from "./components/DonationForm.jsx";
import SuccessView from "./components/SuccessView.jsx";
import Overview from "./components/Overview.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { STORAGE_KEY } from "./config.js";

// =========================================================
// APP – Wurzelkomponente
// Hält den App-weiten State (aktuelle Ansicht, gespeicherte Spenden)
// und kümmert sich um die LocalStorage-Logik.
// =========================================================
export default function App() {
  // "form" oder "success" für den Inhaltsbereich
  const [view, setView] = useState("form");
  const [lastDonation, setLastDonation] = useState(null);

  // Spenden beim Start aus LocalStorage laden (Bonus)
  const [donations, setDonations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  // Bei jeder Änderung in LocalStorage zurückschreiben
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(donations));
    } catch {
      /* Speicher nicht verfügbar – stillschweigend ignorieren */
    }
  }, [donations]);

  // Sanftes Scrollen zu einem Abschnitt
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Erfolgreiche Registrierung verarbeiten
  const handleSuccess = (donation) => {
    setDonations((d) => [...d, donation]);
    setLastDonation(donation);
    setView("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNew = () => {
    setView("form");
    scrollToId("spenden");
  };

  const clearAll = () => {
    if (window.confirm("Wirklich alle gespeicherten Spenden löschen?")) {
      setDonations([]);
    }
  };

  // Navigation aus dem Header
  const onNavigate = (id) => {
    // "spenden" zeigt immer das Formular (nicht die Erfolgsseite)
    if (id === "spenden") setView("form");
    setTimeout(() => scrollToId(id), 30);
  };

  return (
    <>
      <Header onNavigate={onNavigate} />
      <main>
        <Hero onStart={() => { setView("form"); scrollToId("spenden"); }} />

        {/* Inhaltsbereich: Formular ODER Erfolgsseite */}
        {view === "form" ? (
          <DonationForm onSuccess={handleSuccess} />
        ) : (
          <SuccessView donation={lastDonation} onNew={handleNew} />
        )}

        <Overview donations={donations} onClear={clearAll} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
