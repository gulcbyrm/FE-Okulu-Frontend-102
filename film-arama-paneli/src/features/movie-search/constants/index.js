/**
 * Film Arama Paneli — Sabitler
 *
 * Sabitler neden ayri dosyada?
 * → "Magic number" ve "magic string" yazmaktan kurtulursun.
 * → Bir sabiti degistirmen gerektiginde tek yere bakarsin.
 */

export const API_URL = "https://www.omdbapi.com/";

// .env dosyasindan API key'i oku
// Vite'ta env degiskenleri VITE_ ile baslamali
export const API_KEY = import.meta.env.VITE_OMDB_API_KEY || "";

// Tur filtresi secenekleri
export const TYPE_OPTIONS = [
  { value: "", label: "Tum Turler" },
  { value: "movie", label: "Film" },
  { value: "series", label: "Dizi" },
  { value: "game", label: "Oyun" },
];

// Yil filtresi — dinamik olustur
export const YEAR_OPTIONS = (() => {
  const currentYear = new Date().getFullYear();
  const opts = [{ value: "", label: "Tum Yillar" }];
  for (let y = currentYear; y >= 1970; y--) {
    opts.push({ value: String(y), label: String(y) });
  }
  return opts;
})();

// Tur etiketi renkleri — MovieCard icinde kullanilir
export const TYPE_COLORS = {
  movie: {
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.1)",
    border: "rgba(59,130,246,0.3)",
  },
  series: {
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.1)",
    border: "rgba(167,139,250,0.3)",
  },
  game: {
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.3)",
  },
};

export const TYPE_LABELS = {
  movie: "Film",
  series: "Dizi",
  game: "Oyun",
};
