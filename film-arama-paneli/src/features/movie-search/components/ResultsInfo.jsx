import { Flex, Typography } from "antd";

const { Text } = Typography;

/**
 * ResultsInfo Component
 *
 * Arama sonucu ozet bilgisi: "X icin Y sonuc bulundu"
 * Kucuk ama onemli bir UX detayi — kullaniciya ne aradigini
 * ve kac sonuc oldugunu hatirlatir.
 */
export function ResultsInfo({ total, query }) {
  return (
    <Flex justify="space-between" align="center" style={{ marginBottom: 16 }}>
      <Text style={{ color: "#94a3b8", fontSize: 14 }}>
        <Text strong style={{ color: "#f5420b" }}>
          &quot;{query}&quot;
        </Text>{" "}
        icin{" "}
        <Text strong style={{ color: "#e2e8f0" }}>
          {total}
        </Text>{" "}
        sonuc bulundu
      </Text>
    </Flex>
  );
}
