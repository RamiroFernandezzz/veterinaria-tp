import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/auth";

/**
 * Devuelve la acción "Reservar turno": con sesión abre Mis Turnos (con el servicio elegido);
 * sin sesión lleva al login y vuelve a Mis Turnos al ingresar.
 */
export function useReservar() {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  return (servicioId?: number) => {
    const destino = servicioId ? `/turnos?servicio=${servicioId}` : "/turnos";
    if (usuario) navigate(destino);
    else navigate("/login", { state: { from: destino } });
  };
}
