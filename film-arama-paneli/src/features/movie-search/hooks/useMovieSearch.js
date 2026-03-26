import { useState, useCallback, useRef } from "react";
import { API_URL, API_KEY } from "../constants";

/**
 * useMovieSearch — Film arama hook'u
 *
 * Bu hook, film arama isleminin tum "durum yonetimini" kapsuler:
 * - idle:    Henuz arama yapilmadi
 * - loading: API'ye istek atildi, cevap bekleniyor
 * - success: Sonuclar geldi
 * - error:   Bir hata olustu (network, API limiti vs.)
 * - empty:   Arama yapildi ama sonuc bulunamadi
 *
 * Bu 5 durum, bir urunun "yasam dongusu"nu temsil eder.
 * Profesyonel projelerde TanStack Query bu isin hepsini halleder
 * ama prensibi bilmek onemli.
 */
export function useMovieSearch() {
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [totalResults, setTotalResults] = useState(0);

  // Onceki istegi iptal etmek icin AbortController
  // Kullanici hizla yazdiginda eski istekler gereksiz olur
  const abortRef = useRef(null);

  const search = useCallback(async (query, type = "", year = "") => {
    if (!API_KEY) {
      setStatus("error");
      setErrorMsg(
        "API key bulunamadi. .env dosyasina VITE_OMDB_API_KEY ekleyin."
      );
      return;
    }

    // Onceki istegi iptal et — race condition onleme
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("loading");
    setErrorMsg("");

    try {
      const params = new URLSearchParams({ apikey: API_KEY, s: query });
      if (type) params.set("type", type);
      if (year) params.set("y", year);

      const res = await fetch(`${API_URL}?${params}`, {
        signal: controller.signal,
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      if (data.Response === "True") {
        setResults(data.Search);
        setTotalResults(parseInt(data.totalResults, 10));
        setStatus("success");
      } else {
        // API "False" dondurdu — film bulunamadi
        setResults([]);
        setTotalResults(0);
        setStatus("empty");
      }
    } catch (err) {
      // AbortError = kullanici yeni arama yapti, eski iptal edildi
      if (err.name === "AbortError") return;

      setResults([]);
      setTotalResults(0);
      setErrorMsg(err.message || "Bilinmeyen bir hata olustu");
      setStatus("error");
    }
  }, []);

  const reset = useCallback(() => {
    setResults([]);
    setStatus("idle");
    setErrorMsg("");
    setTotalResults(0);
  }, []);

  return { results, status, errorMsg, totalResults, search, reset };
}
