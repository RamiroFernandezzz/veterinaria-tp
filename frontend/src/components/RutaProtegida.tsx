import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/auth";
import type { Rol } from "../types";

interface Props {
  children: ReactNode;
  rolRequerido?: Rol;
}

export default function RutaProtegida({ children, rolRequerido }: Props) {
  const { usuario, cargando } = useAuth();
  const location = useLocation();

  if (cargando) {
    return (
      <p role="status" className="py-10 text-center text-sm text-muted">
        Cargando sesión...
      </p>
    );
  }
  // Sin sesión: va al login y, al ingresar, vuelve a la pantalla que quería abrir.
  if (!usuario) {
    return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />;
  }
  if (rolRequerido && usuario.rol !== rolRequerido) return <Navigate to="/" replace />;

  return <>{children}</>;
}
