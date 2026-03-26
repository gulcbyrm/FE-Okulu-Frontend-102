import { theme } from "antd";

/**
 * Ant Design Dark Theme — Ozellestirilmis Token'lar
 *
 * ConfigProvider'a verilen bu obje, tum component'lerin rengini,
 * border-radius'unu, fontunu vs. tek noktadan yonetir.
 * "Design Token" kavrami: tek degisiklik → tum uygulama guncellenir.
 */
const appTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: "#f5420b",
    colorBgContainer: "#111827",
    colorBgElevated: "#1a2235",
    colorBorder: "#1e3a5f",
    colorBorderSecondary: "#162032",
    colorText: "#e2e8f0",
    colorTextSecondary: "#94a3b8",
    borderRadius: 10,
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    fontSize: 14,
  },
  components: {
    Input: {
      activeBorderColor: "#f5550b",
      hoverBorderColor: "#f52e0b",
      colorBgContainer: "#1e293b",
    },
    Select: {
      colorBgContainer: "#1e293b",
      optionSelectedBg: "rgba(245,158,11,0.12)",
    },
    Button: {
      primaryColor: "#000",
    },
    Card: {
      colorBgContainer: "#111827",
    },
    Modal: {
      contentBg: "#111827",
      headerBg: "#111827",
    },
    Rate: {
      colorFillContent: "#334155",
    },
  },
};

export default appTheme;
