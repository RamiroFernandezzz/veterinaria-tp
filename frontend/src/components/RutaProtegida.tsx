import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/auth";
import type { Rol } from "../types";

interface Props {
  children: ReactNode;
  rolRequerido?: Rol;
}

export default function RutaProtegida({ children, rolRequerido }: Props) {
  const { usuario, cargando } = useAuth();

  if (cargando) return <p style={{ padding: "24px" }}>Cargando sesión...</p>;
  if (!usuario) return <Navigate to="/login" replace />;
  if (rolRequerido && usuario.rol !== rolRequerido) return <Navigate to="/" replace />;

  return <>{children}</>;
}