import { Row, Col, Card, Skeleton } from "antd";

/**
 * LoadingState Component
 *
 * Mufredat Bolum 4: State Triad — Loading
 *
 * "Loading state bir nezaket."
 * Kullanici 3 saniye bos ekrana bakarsa uygulamanin kirildigini dusunur.
 * Skeleton kartlar, gercek icerigin yerini tutar — kullanici ne gelecegini
 * sezgisel olarak anlar ve beklemeyi tolere eder.
 *
 * Profesyonel karsilik: TanStack Query bu durumu otomatik yonetir.
 */
export function LoadingState() {
  return (
    <Row gutter={[16, 16]}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Col key={i} xs={12} sm={8} md={6}>
          <Card
            style={{
              background: "#111827",
              border: "1px solid #1e293b",
              borderRadius: 12,
            }}
            styles={{ body: { padding: 0 } }}
          >
            <Skeleton.Image
              active
              style={{ width: "100%", height: 220, display: "block" }}
            />
            <div style={{ padding: 14 }}>
              <Skeleton
                active
                title={{ width: "80%" }}
                paragraph={{ rows: 1, width: "40%" }}
              />
            </div>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
