import { BrowserRouter } from "react-router-dom";

import { Layout, ThemeProvider } from "components";
import { GlobalSettingsProvider, LibraryProvider } from "contexts";

const App = () => {
  return (
    <BrowserRouter>
      <GlobalSettingsProvider>
        <ThemeProvider>
          <LibraryProvider>
            <Layout />
          </LibraryProvider>
        </ThemeProvider>
      </GlobalSettingsProvider>
    </BrowserRouter>
  );
};

export default App;
