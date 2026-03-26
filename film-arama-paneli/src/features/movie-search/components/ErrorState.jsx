import { Alert, Button } from "antd";
import { WarningOutlined } from "@ant-design/icons";

/**
 * ErrorState Component
 *
 * Mufredat Bolum 4: State Triad — Error
 *
 * "Error state bir durustluk."
 * Kullaniciya ne oldugunu acikca soyler ve bir cikis yolu sunar.
 * "Tekrar Dene" butonu → kullaniciya kontrol hissi verir.
 *
 * Profesyonel projelerde TanStack Query otomatik retry yapar,
 * ama kullaniciya her zaman manuel retry secenegi de sunulmali.
 */
export function ErrorState({ message, onRetry }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ fontSize: 56, marginBottom: 16, color: "#f43f5e" }}>
        <WarningOutlined />
      </div>
      <Alert
        title="Bir hata olustu"
        description={message}
        type="error"
        showIcon
        style={{
          background: "rgba(244,63,94,0.06)",
          border: "1px solid rgba(244,63,94,0.2)",
          borderRadius: 12,
          maxWidth: 420,
          margin: "0 auto 16px",
        }}
      />
      <Button type="primary" onClick={onRetry} size="large">
        Tekrar Dene
      </Button>
    </div>
  );
}
