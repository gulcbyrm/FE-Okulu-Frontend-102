import { useState } from "react";
import {
  Card,
  Input,
  Select,
  Button,
  Space,
  Flex,
  Typography,
  Grid,
  Segmented,
} from "antd";
import { SearchOutlined, VideoCameraOutlined } from "@ant-design/icons";
import { TYPE_OPTIONS, YEAR_OPTIONS } from "../constants";

const { Title, Text } = Typography;
const { Search } = Input;
const { useBreakpoint } = Grid;

/**
 * SearchBar Component
 *
 * Mufredat Bolum 2-3: Kullanici etkilesimi + Form dogrulama
 *
 * Bu component'in sorumlulugu:
 * - Kullanicidan arama terimini almak
 * - Tur ve yil filtrelerini yonetmek
 * - Validasyon: bos alan kontrolu, min 2 karakter
 * - Hata mesajini anlik gostermek (UX karari: yazarken temizle)
 *
 * Props pattern: "callback prop"
 * → onSearch, onReset fonksiyonlari disaridan gelir
 * → SearchBar ne yapilacagini bilmez, sadece "ne zaman" yapilacagini bilir
 */
export function SearchBar({ onSearch, onReset, isLoading, view, setView }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [year, setYear] = useState("");
  const [error, setError] = useState("");

  const screens = useBreakpoint();

  // Validasyon — form "sozlesmesi"nin kurallarini kontrol et
  const validate = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Lutfen bir film adi girin";
    if (trimmed.length < 2) return "En az 2 karakter girin";
    return "";
  };

  const handleSearch = () => {
    const validationError = validate(query);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError("");
    onSearch(query.trim(), type, year);
  };

  const handleClear = () => {
    setQuery("");
    setType("");
    setYear("");
    setError("");
    onReset();
  };

  // Yazarken hata mesajini temizle — anlik geri bildirim
  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (error && val.trim().length >= 2) setError("");
  };

  return (
    <Card
      style={{
        background: "linear-gradient(135deg, #111827 0%, #1a2235 100%)",
        border: "1px solid #1e3a5f",
        borderRadius: 16,
      }}
    >
      <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
        {/* <Flex align="center" gap={8}>
          <VideoCameraOutlined style={{ fontSize: 24, color: "#f5420b" }} />
          <Title level={4} style={{ margin: 0, color: "#e2e8f0" }}>
            Film Arama Paneli
          </Title>
        </Flex> */}
        <Flex
          align="center"
          justify="space-between"
          style={{ marginBottom: 16 }}
        >
          {/* SOL TARAF */}
          <Flex align="center" gap={8}>
            <VideoCameraOutlined style={{ fontSize: 24, color: "#f5420b" }} />
            <Title level={4} style={{ margin: 0, color: "#e2e8f0" }}>
              Film Arama Paneli
            </Title>
          </Flex>

          {/* SAĞ TARAF (TOGGLE) */}
          <Segmented
            size="middle"
            options={[
              { label: "Filmler", value: "search" },
              { label: "Favoriler", value: "favorites" },
            ]}
            value={view}
            onChange={setView}
            style={{
              background: "#0f172a",
              padding: 4,
              borderRadius: 8,
              background: "linear-gradient(135deg, #f5420b, #5532f1)",
            }}
          />
        </Flex>
        <Flex gap={12} wrap="wrap" align="start">
          <div style={{ flex: "1 1 260px", minWidth: 200 }}>
            <Search
              placeholder="Film adi girin... (orn: Inception)"
              value={query}
              onChange={handleInputChange}
              onSearch={handleSearch}
              enterButton={
                <Button
                  type="primary"
                  loading={isLoading}
                  icon={<SearchOutlined />}
                >
                  Ara
                </Button>
              }
              size="large"
              status={error ? "error" : ""}
              allowClear
              onClear={handleClear}
            />
            {error && (
              <Text
                type="danger"
                style={{ fontSize: 12, marginTop: 4, display: "block" }}
              >
                {error}
              </Text>
            )}
          </div>

          <Select
            value={type}
            onChange={setType}
            options={TYPE_OPTIONS}
            style={{ width: screens.sm ? 160 : "100%", flexShrink: 0 }}
            size="large"
          />

          <Select
            value={year}
            onChange={setYear}
            options={YEAR_OPTIONS}
            style={{ width: screens.sm ? 130 : "100%", flexShrink: 0 }}
            size="large"
            showSearch
            optionFilterProp="label"
          />
        </Flex>
      </Space>
    </Card>
  );
}
