import { useLocation, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useAuth } from "../context/auth";
import { mensajeError } from "../lib/format";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = (useLocation().state as { from?: string } | null)?.from;

  return (
    <AuthCard
      onSubmit={async ({ email, password }) => {
        try {
          const usuario = await login(email, password);
          navigate(from ?? (usuario.rol === "ADMIN" ? "/admin" : "/turnos"), { replace: true });
        } catch (err) {
          throw new Error(mensajeError(err, "Error al iniciar sesión"));
        }
      }}
    />
  );
}
