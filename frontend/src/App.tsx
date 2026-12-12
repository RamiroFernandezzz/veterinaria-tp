import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import RutaProtegida from "./components/RutaProtegida";
import { ActionLink, Card } from "./components/UI";
import { AuthProvider } from "./context/AuthContext";
import AdminPage from "./pages/AdminPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import MascotasPage from "./pages/MascotasPage";
import RegistroPage from "./pages/RegistroPage";
import ServiciosPage from "./pages/ServiciosPage";
import TurnosPage from "./pages/TurnosPage";

function NotFoundPage() {
  return (
    <Card className="mx-auto max-w-lg p-7 text-center">
      <h1 className="text-2xl font-extrabold">No encontramos esa página</h1>
      <ActionLink to="/" className="mt-5">
        Volver al inicio
      </ActionLink>
    </Card>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<ServiciosPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/registro" element={<RegistroPage />} />
            <Route
              path="/mascotas"
              element={
                <RutaProtegida>
                  <MascotasPage />
                </RutaProtegida>
              }
            />
            <Route
              path="/turnos"
              element={
                <RutaProtegida>
                  <TurnosPage />
                </RutaProtegida>
              }
            />
            <Route
              path="/admin"
              element={
                <RutaProtegida rolRequerido="ADMIN">
                  <AdminPage />
                </RutaProtegida>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
