import { useState } from "react";
import { Layout, Typography, Space, Row, Col } from "antd";

// Component'ler — barrel export sayesinde tek satirda import
import {
  SearchBar,
  MovieCard,
  MovieDetailModal,
  LoadingState,
  EmptyState,
  ErrorState,
  ResultsInfo,
} from "./components";

// Hook'lar — is mantigi component'ten ayri
import { useMovieSearch } from "./hooks/useMovieSearch";
import { useMovieDetail } from "./hooks/useMovieDetail";
import { useFavorites } from "../movie-fav/hooks/useFavorites";
const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

/**
 * MovieSearchPage — Sayfa Component'i (Orkestrator)
 *
 * Bu component kendisi is mantigi icermez.
 * Sadece hook'lardan gelen veriyi component'lere dagitir.
 *
 * Mimari katmanlar:
 * 1. Hook'lar → Veriyi yonetir (useMovieSearch, useMovieDetail)
 * 2. Component'ler → Gorunumu olusturur (SearchBar, MovieCard, ...)
 * 3. Page → Ikisini birlestirir, layout'u kurar
 *
 * Bu ayrim buyudukce hayat kurtarir:
 * - Hook'u test et → veri akisi dogru mu?
 * - Component'i test et → gorunum dogru mu?
 * - Page'i test et → birlikte calisiyorlar mi?
 */
export function MovieSearchPage() {
  const { results, status, errorMsg, totalResults, search, reset } =
    useMovieSearch();
  const {
    detail,
    loading: detailLoading,
    fetchDetail,
    clearDetail,
  } = useMovieDetail();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [lastQuery, setLastQuery] = useState("");
  const [lastType, setLastType] = useState("");
  const [lastYear, setLastYear] = useState("");
  const [view, setView] = useState("search");
  const handleSearch = (query, type, year) => {
    setLastQuery(query);
    setLastType(type);
    setLastYear(year);
    search(query, type, year);
  };

  const handleRetry = () => {
    if (lastQuery) search(lastQuery, lastType, lastYear);
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#0a0e17" }}>
      {/* ── Header ── */}
      <Header
        style={{
          background: "linear-gradient(180deg, #111827 0%, #0a0e17 100%)",
          height: "auto",
          padding: "20px 24px 12px",
          lineHeight: 1.5,
          borderBottom: "1px solid #162032",
          textAlign: "center",
        }}
      >
        <Text
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            background: "linear-gradient(135deg, #f5420b, #5532f1)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Frontend Development 102 — Canli Demo
        </Text>
        <Title
          level={3}
          style={{ color: "#e2e8f0", margin: "4px 0 0", fontWeight: 800 }}
        >
          Film Arama Paneli
        </Title>
      </Header>

      {/* ── Content ── */}
      <Content
        style={{
          maxWidth: 1120,
          width: "100%",
          margin: "0 auto",
          padding: "24px 20px 60px",
        }}
      >
        <Space orientation="vertical" size="large" style={{ width: "100%" }}>
          {/* Arama Formu */}
          <SearchBar
            onSearch={handleSearch}
            onReset={reset}
            isLoading={status === "loading"}
            view={view}
            setView={setView}
          />

          {/* Sonuc Alani — Status'e gore dogru component'i goster */}
          <div>
            {view === "search" ? (
              <>
                {status === "idle" && <EmptyState searched={false} />}
                {status === "loading" && <LoadingState />}
                {status === "error" && (
                  <ErrorState message={errorMsg} onRetry={handleRetry} />
                )}
                {status === "empty" && <EmptyState searched />}
                {status === "success" && (
                  <>
                    <ResultsInfo total={totalResults} query={lastQuery} />
                    <Row gutter={[16, 16]}>
                      {results.map((movie, i) => (
                        <Col key={`${movie.imdbID}-${i}`} xs={12} sm={8} md={6}>
                          <MovieCard
                            movie={movie}
                            onClick={fetchDetail}
                            index={i}
                            isFavorite={isFavorite(movie.imdbID)}
                            onToggleFavorite={toggleFavorite}
                          />
                        </Col>
                      ))}
                    </Row>
                  </>
                )}
              </>
            ) : (
              <Row gutter={[16, 16]}>
                {favorites.length === 0 ? (
                  <Text style={{ color: "white" }}>Favori film yok</Text>
                ) : (
                  favorites.map((movie, i) => (
                    <Col key={`${movie.imdbID}-${i}`} xs={12} sm={8} md={6}>
                      <MovieCard
                        movie={movie}
                        onClick={fetchDetail}
                        index={i}
                        isFavorite={true}
                        onToggleFavorite={toggleFavorite}
                      />
                    </Col>
                  ))
                )}
              </Row>
            )}
          </div>
        </Space>
      </Content>

      {/* ── Footer ── */}
      <Footer
        style={{
          background: "transparent",
          textAlign: "center",
          borderTop: "1px solid #162032",
          padding: "16px 24px",
        }}
      >
        <Text style={{ color: "#475569", fontSize: 12 }}>
          Frontend Development 102 · FE Okulu · Film Arama Paneli Demo
        </Text>
      </Footer>

      {/* ── Detay Modal ── */}
      <MovieDetailModal
        detail={detail}
        loading={detailLoading}
        onClose={clearDetail}
        isFavorite={isFavorite(detail?.imdbID)}
        onToggleFavorite={toggleFavorite}
      />
    </Layout>
  );
}
