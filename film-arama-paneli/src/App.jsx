import { ConfigProvider } from "antd";
import appTheme from "./config/theme";
import { MovieSearchPage } from "./features/movie-search/MovieSearchPage";

/**
 * App — Kok Component
 *
 * Sorumlulugu: Global konfigurasyon (tema, locale, router vs.)
 * Is mantigi icermez, sadece provider'lari sarar.
 *
 * ConfigProvider → Ant Design'in "tek noktadan tema yonetimi"
 * Bir rengi burada degistirirsen tum uygulama guncellenir.
 */
function App() {
  return (
    <ConfigProvider theme={appTheme}>
      <MovieSearchPage />
    </ConfigProvider>
  );
}

export default App;
