import { Typography } from "antd";
import { SearchOutlined, VideoCameraOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

/**
 * EmptyState Component
 *
 * Mufredat Bolum 4: State Triad — Empty
 *
 * "Empty state bir rehberlik."
 * Iki farkli senaryo:
 * 1. Henuz arama yapilmadi → "Kesfetmeye basla" (tesvik)
 * 2. Arama yapildi ama sonuc yok → "Farkli deneyin" (yonlendirme)
 *
 * Bos ekran birakmak en kotu UX kararidir.
 * Kullaniciya her zaman bir sonraki adimi goster.
 */
export function EmptyState({ searched }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: 56, marginBottom: 16, color: "#475569" }}>
        {searched ? <SearchOutlined /> : <VideoCameraOutlined />}
      </div>
      <Title level={4} style={{ color: "#94a3b8", fontWeight: 600 }}>
        {searched ? "Sonuc bulunamadi" : "Kesfetmeye basla"}
      </Title>
      <Text style={{ color: "#64748b", fontSize: 14 }}>
        {searched
          ? "Farkli bir arama terimi veya filtre deneyin"
          : "Yukardaki arama cubuguna bir film adi yazin"}
      </Text>
    </div>
  );
}
