import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import EducacionFinancieraPage from "./pages/EducacionFinancieraPage.jsx";
import HistoriaPage from "./pages/HistoriaPage.jsx";
import NoticiasPage from "./pages/NoticiasPage.jsx";
import PoliticaDePrivacidadPage from "./pages/PoliticaDePrivacidadPage.jsx";
import PreguntasFrecuentesPage from "./pages/PreguntasFrecuentesPage.jsx";
import ResponsabilidadSocialPage from "./pages/ResponsabilidadSocialPage.jsx";
import ServiciosPage from "./pages/ServiciosPage.jsx";
import SobreNosotrosPage from "./pages/SobreNosotrosPage.jsx";
import TecnologiaPage from "./pages/TecnologiaPage.jsx";
import TerminosYCondicionesPage from "./pages/TerminosYCondicionesPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/educacion-financiera" element={<EducacionFinancieraPage />} />
      <Route path="/historia" element={<HistoriaPage />} />
      <Route path="/noticias" element={<NoticiasPage />} />
      <Route path="/politica-de-privacidad" element={<PoliticaDePrivacidadPage />} />
      <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentesPage />} />
      <Route path="/responsabilidad-social" element={<ResponsabilidadSocialPage />} />
      <Route path="/servicios" element={<ServiciosPage />} />
      <Route path="/sobre-nosotros" element={<SobreNosotrosPage />} />
      <Route path="/tecnologia" element={<TecnologiaPage />} />
      <Route path="/terminos-y-condiciones" element={<TerminosYCondicionesPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
