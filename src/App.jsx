import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import AppLayout from "./pages/AppLayout";
import Stats from "./pages/Stats";
import { QuoteProvider } from "./contexts/QuotesContext";
import SavedQuotes from "./pages/SavedQuotes";

function App() {
  return (
    <QuoteProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="about" element={<About />} />
          <Route path="stats" element={<Stats />} />
          <Route path="app" element={<AppLayout />}>
            <Route path="quotes" element={<SavedQuotes />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QuoteProvider>
  );
}

export default App;
