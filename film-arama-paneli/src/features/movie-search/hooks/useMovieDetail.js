import { useState, useCallback } from "react";
import { API_URL, API_KEY } from "../constants";

/**
 * useMovieDetail — Tek bir filmin detay bilgisini ceker
 *
 * Arama sonuclarinda sadece baslik/yil/poster gelir (ozet veri).
 * Kullanici bir karta tikladiginda, o filmin IMDB ID'si ile
 * detay API'sine istek atilir: yonetmen, oyuncular, puan, oduller...
 *
 * Bu "master-detail" pattern'i: liste → detay gecisi
 * hemen her uygulamada vardir (e-ticaret, haberler, sosyal medya).
 */
export function useMovieDetail() {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDetail = useCallback(async (imdbID) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.Response === "True") {
        setDetail(data);
      }
    } catch {
      // Hata durumunda sessizce kapat — UX karari
      // Detay acilmazsa kullanici listeye donebilir
    } finally {
      setLoading(false);
    }
  }, []);

  const clearDetail = useCallback(() => setDetail(null), []);

  return { detail, loading, fetchDetail, clearDetail };
}
