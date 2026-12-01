import { Routes, Route } from "react-router";
import Header from "./components/Header";
import { TemporadaProvider } from "./context/TemporadaContext";
import PartidasPage from "./pages/PartidasPage";
import PartidaDetalhePage from "./pages/PartidaDetalhePage";
import ClassificacaoPage from "./pages/ClassificacaoPage";
import TimesPage from "./pages/TimesPage";
import TimeDetalhePage from "./pages/TimeDetalhePage";
import ArbitrosPage from "./pages/ArbitrosPage";
import ArbitroDetalhePage from "./pages/ArbitroDetalhePage";
import EstadiosPage from "./pages/EstadiosPage";
import EstadioDetalhePage from "./pages/EstadioDetalhePage";

function App() {
  return (
    <TemporadaProvider>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<PartidasPage />} />
          <Route path="/partida/:id" element={<PartidaDetalhePage />} />
          <Route path="/classificacao" element={<ClassificacaoPage />} />
          <Route path="/times" element={<TimesPage />} />
          <Route path="/times/:slug" element={<TimeDetalhePage />} />
          <Route path="/arbitros" element={<ArbitrosPage />} />
          <Route path="/arbitros/:slug" element={<ArbitroDetalhePage />} />
          <Route path="/estadios" element={<EstadiosPage />} />
          <Route path="/estadios/:slug" element={<EstadioDetalhePage />} />
        </Routes>
      </main>
    </TemporadaProvider>
  );
}

export default App;