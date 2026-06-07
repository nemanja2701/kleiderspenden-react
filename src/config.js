// =========================================================
// Zentrale Konfiguration / Konstanten
// Hier kann der Verein alle Werte bequem anpassen.
// =========================================================

// PLZ-Präfix der Geschäftsstelle (Hamburg = 20xxx).
// Abholungen sind nur in dieser Region möglich.
export const OFFICE = {
  city: "Hamburg",
  plzPrefix: "20",
  address: "Spendenstraße 12, 20095 Hamburg",
  email: "spenden@verein-beispiel.de",
  phone: "040 / 123 456 78",
  hours: "Mo–Fr, 9–17 Uhr",
};

// Auswählbare Krisengebiete
export const CRISIS_REGIONS = ["Ukraine", "Syrien", "Sudan", "Gaza", "Afghanistan", "Jemen"];

// Auswählbare Kleidungsarten
export const CLOTHING_TYPES = [
  "Winterkleidung",
  "Sommerkleidung",
  "Jacken & Mäntel",
  "Schuhe",
  "Babykleidung",
  "Decken & Bettwäsche",
  "Sonstiges",
];

// Schlüssel für die LocalStorage-Speicherung
export const STORAGE_KEY = "kleiderspenden";
