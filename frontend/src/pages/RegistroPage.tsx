import { useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { useAuth } from "../context/auth";
import { mensajeError } from "../lib/format";

export default function RegistroPage() {
  const { registro } = useAuth();
  const navigate = useNavigate();

  return (
    <AuthCard
      registro
      onSubmit={async ({ nombre, email, password, telefono }) => {
        try {
          await registro(nombre, email, password, telefono);
          navigate("/mascotas", { replace: true });
        } catch (err) {
          throw new Error(mensajeError(err, "Error al registrarse"));
        }
      }}
    />
  );
}
