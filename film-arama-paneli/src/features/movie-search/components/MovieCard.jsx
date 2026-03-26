import { Card, Tag, Typography, Flex } from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";
import { TYPE_COLORS, TYPE_LABELS } from "../constants";

const { Text } = Typography;

/**
 * MovieCard Component
 *
 * Mufredat Bolum 5: Component dusuncesi — "Veri girer, arayuz cikar"
 *
 * Bu component'in TEK gorevi: bir film objesini gorsel karta donusturmek.
 * Verinin nereden geldigini bilmez, tiklandiginda ne olacagini bilmez.
 * Sadece props alir, JSX dondurur.
 *
 * → Tekrar kullanilabilirlik: Favoriler sayfasinda da ayni karti kullanirsin
 * → Izolasyon: Bu component bozulursa SearchBar etkilenmez
 * → Test edilebilirlik: Sadece props ver, ciktisini kontrol et
 */
export function MovieCard({ movie, onClick, index }) {
  const tc = TYPE_COLORS[movie.Type] || TYPE_COLORS.movie;
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div
      className="fade-up"
      style={{ animationDelay: `${index * 60}ms`, height: "100%" }}
    >
      <Card
        className="movie-card"
        hoverable
        onClick={() => onClick(movie.imdbID)}
        style={{
          background: "#111827",
          border: "1px solid #1e293b",
          borderRadius: 12,
          overflow: "hidden",
          height: "100%",
        }}
        styles={{ body: { padding: 0 } }}
        cover={
          hasPoster ? (
            <img
              src={movie.Poster}
              alt={movie.Title}
              style={{
                width: "100%",
                aspectRatio: "2/3",
                objectFit: "cover",
              }}
              loading="lazy"
            />
          ) : (
            <div className="poster-placeholder">
              <PlayCircleOutlined style={{ fontSize: 40 }} />
            </div>
          )
        }
      >
        <div style={{ padding: "12px 14px 16px" }}>
          <Text
            strong
            style={{
              color: "#e2e8f0",
              fontSize: 14,
              display: "block",
              marginBottom: 6,
            }}
            ellipsis={{ tooltip: movie.Title }}
          >
            {movie.Title}
          </Text>
          <Flex justify="space-between" align="center">
            <Tag
              style={{
                background: tc.bg,
                border: `1px solid ${tc.border}`,
                color: tc.color,
                borderRadius: 6,
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {TYPE_LABELS[movie.Type] || movie.Type}
            </Tag>
            <Text
              style={{
                color: "#64748b",
                fontSize: 13,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {movie.Year}
            </Text>
          </Flex>
        </div>
      </Card>
    </div>
  );
}
