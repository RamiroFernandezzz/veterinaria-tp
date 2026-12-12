import { money, iconoServicio } from "../lib/format";
import { useAuth } from "../context/auth";
import type { Servicio } from "../types";
import Icon from "./Icon";
import { Button, Card } from "./UI";

const colores: Record<string, string> = {
  stethoscope: "bg-teal-50 text-deep",
  syringe: "bg-sky-50 text-sky-800",
  scissors: "bg-violet-50 text-violet-800",
  flask: "bg-amber-50 text-amber-800",
};

interface Props {
  servicio: Servicio;
  /** Versión de la portada: sin botones de acción. */
  home?: boolean;
  onReservar?: (id: number) => void;
  onEditar?: () => void;
  onEliminar?: () => void;
}

export default function ServiceCard({ servicio, home, onReservar, onEditar, onEliminar }: Props) {
  const { usuario } = useAuth();
  const icono = iconoServicio(servicio.nombre);

  return (
    <Card className="flex min-w-0 flex-col p-4 transition-shadow hover:shadow-md phone:p-5">
      <span className={`mb-4 grid size-11 place-items-center rounded-[10px] ${colores[icono]}`}>
        <Icon name={icono} size={23} />
      </span>
      <h3 className="text-[15px] leading-[1.35] font-extrabold">{servicio.nombre}</h3>
      <p className="mt-2 flex-1 text-sm leading-[1.55] text-muted">
        {servicio.descripcion || "Atención veterinaria profesional."}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-line pt-3.5">
        <span className="text-xl font-extrabold tracking-tight text-deep">{money(servicio.precio)}</span>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-muted">
          <Icon name="clock" size={15} />
          {servicio.duracionMin} min
        </span>
      </div>
      {!home &&
        (usuario?.rol === "ADMIN" ? (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="secondary" onClick={onEditar}>
              Editar
            </Button>
            <Button variant="danger" onClick={onEliminar}>
              Eliminar
            </Button>
          </div>
        ) : (
          <Button className="mt-4" variant="outline" onClick={() => onReservar?.(servicio.id)}>
            {usuario ? "Reservar turno" : "Iniciá sesión para reservar"}
          </Button>
        ))}
    </Card>
  );
}
