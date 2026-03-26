import {
  Modal,
  Flex,
  Typography,
  Tag,
  Rate,
  Divider,
  Descriptions,
  Skeleton,
} from "antd";
import { PlayCircleOutlined } from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

/**
 * MovieDetailModal Component
 *
 * "Master-Detail" pattern'inin "detail" kismi.
 * Liste → Kart tiklama → Detay modal'i
 *
 * Bu pattern hemen her uygulamada vardir:
 * - E-ticaret: Urun listesi → Urun detay
 * - Twitter: Feed → Tweet detay
 * - Spotify: Playlist → Sarki detay
 */
export function MovieDetailModal({ detail, loading, onClose }) {
  if (!detail && !loading) return null;

  const ratingValue =
    detail?.imdbRating && detail.imdbRating !== "N/A"
      ? parseFloat(detail.imdbRating) / 2
      : 0;

  return (
    <Modal
      open={!!detail || loading}
      onCancel={onClose}
      footer={null}
      width={720}
      centered
      styles={{
        content: {
          background: "#111827",
          border: "1px solid #1e3a5f",
          borderRadius: 16,
          padding: 0,
        },
        header: { background: "#111827" },
      }}
    >
      {loading ? (
        <div style={{ padding: 40 }}>
          <Skeleton
            active
            avatar={{ shape: "square", size: 200 }}
            paragraph={{ rows: 6 }}
          />
        </div>
      ) : detail ? (
        <div style={{ padding: 24 }}>
          <Flex gap={24} wrap="wrap">
            {/* Poster */}
            {detail.Poster && detail.Poster !== "N/A" ? (
              <img
                src={detail.Poster}
                alt={detail.Title}
                style={{
                  width: 200,
                  borderRadius: 12,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
            ) : (
              <div
                className="poster-placeholder"
                style={{ width: 200, height: 300, flexShrink: 0 }}
              >
                <PlayCircleOutlined style={{ fontSize: 40 }} />
              </div>
            )}

            {/* Bilgiler */}
            <div style={{ flex: 1, minWidth: 240 }}>
              <Title level={3} style={{ color: "#e2e8f0", margin: "0 0 4px" }}>
                {detail.Title}
              </Title>
              <Text style={{ color: "#64748b", fontSize: 14 }}>
                {detail.Year} · {detail.Runtime} · {detail.Rated}
              </Text>

              {/* IMDB Rating */}
              {ratingValue > 0 && (
                <Flex align="center" gap={8} style={{ margin: "12px 0" }}>
                  <Rate
                    disabled
                    allowHalf
                    value={ratingValue}
                    style={{ fontSize: 16, color: "#f5420b" }}
                  />
                  <Tag
                    style={{
                      background: "rgba(245, 46, 11, 0.1)",
                      border: "1px solid rgba(245, 46, 11, 0.3)",
                      color: "#f5420b",
                      borderRadius: 6,
                      fontWeight: 700,
                      fontSize: 13,
                    }}
                  >
                    {detail.imdbRating}/10
                  </Tag>
                  <Text style={{ color: "#64748b", fontSize: 12 }}>
                    ({detail.imdbVotes} oy)
                  </Text>
                </Flex>
              )}

              {/* Turler */}
              <Flex gap={6} wrap="wrap" style={{ margin: "10px 0" }}>
                {detail.Genre?.split(",").map((g) => (
                  <Tag
                    key={g.trim()}
                    style={{
                      background: "rgba(6,182,212,0.08)",
                      border: "1px solid rgba(6,182,212,0.25)",
                      color: "#06b6d4",
                      borderRadius: 6,
                      fontSize: 11,
                    }}
                  >
                    {g.trim()}
                  </Tag>
                ))}
              </Flex>

              {/* Ozet */}
              <Paragraph
                style={{
                  color: "#94a3b8",
                  fontSize: 13,
                  lineHeight: 1.7,
                  marginTop: 12,
                }}
              >
                {detail.Plot}
              </Paragraph>

              <Divider style={{ borderColor: "#1e293b", margin: "14px 0" }} />

              {/* Detay Bilgileri */}
              <Descriptions
                column={1}
                size="small"
                styles={{
                  label: {
                    color: "#64748b",
                    fontSize: 12,
                    fontWeight: 600,
                    width: 90,
                  },
                  content: { color: "#e2e8f0", fontSize: 13 },
                }}
              >
                <Descriptions.Item label="Yonetmen">
                  {detail.Director}
                </Descriptions.Item>
                <Descriptions.Item label="Oyuncular">
                  {detail.Actors}
                </Descriptions.Item>
                {detail.Awards && detail.Awards !== "N/A" && (
                  <Descriptions.Item label="Oduller">
                    <Text style={{ color: "#f5420b" }}>{detail.Awards}</Text>
                  </Descriptions.Item>
                )}
              </Descriptions>
            </div>
          </Flex>
        </div>
      ) : null}
    </Modal>
  );
}
