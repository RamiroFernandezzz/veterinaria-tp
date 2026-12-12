import { useState } from "react";
import { fechaTurno } from "../lib/format";
import type { EstadoTurno, Turno } from "../types";
import Icon from "./Icon";
import { control } from "./styles";
import { Badge, Button, Card, Input } from "./UI";

interface Props {
  turno: Turno;
  /** Vista del veterinario: muestra al dueño y permite cambiar estado y notas. */
  admin?: boolean;
  onActualizar: (estado: EstadoTurno, notasVet?: string) => Promise<void>;
}

export default function AppointmentItem({ turno, admin, onActualizar }: Props) {
  const notasGuardadas = turno.notasVet ?? "";
  const [notas, setNotas] = useState(notasGuardadas);
  const [enviando, setEnviando] = useState(false);
  const activo = turno.estado === "PENDIENTE" || turno.estado === "CONFIRMADO";
  const dueno = turno.usuario;

  async function actualizar(estado: EstadoTurno, notasVet?: string) {
    setEnviando(true);
    try {
      await onActualizar(estado, notasVet);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Card className="min-w-0 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-extrabold">{turno.servicio.nombre}</h3>
        <Badge estado={turno.estado} />
      </div>
      <div className="mt-3 grid gap-1.5 text-sm leading-6 break-words text-muted">
        <p className="flex items-center gap-2">
          <Icon name="paw" size={16} />
          {turno.mascota.nombre}
          {admin && ` (${turno.mascota.especie})`}
        </p>
        {admin && dueno && (
          <p>
            <strong className="text-ink">Dueño:</strong> {dueno.nombre} · {dueno.email}
            {dueno.telefono && ` · ${dueno.telefono}`}
          </p>
        )}
        <p className="flex items-center gap-2">
          <Icon name="calendar" size={16} />
          {fechaTurno(turno.fechaHora)}
        </p>
        {turno.motivo && (
          <p>
            <strong className="text-ink">Motivo:</strong> {turno.motivo}
          </p>
        )}
      </div>

      {admin ? (
        <div className="mt-4 grid gap-3 border-t border-line pt-4">
          <Input label="Notas veterinarias / diagnóstico">
            <textarea
              className={control}
              name="notasVet"
              rows={2}
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
            />
          </Input>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="info"
              disabled={turno.estado !== "PENDIENTE" || enviando}
              onClick={() => actualizar("CONFIRMADO", notas)}
            >
              Confirmar
            </Button>
            <Button variant="success" disabled={!activo || enviando} onClick={() => actualizar("COMPLETADO", notas)}>
              Completar
            </Button>
            <Button variant="danger" disabled={!activo || enviando} onClick={() => actualizar("CANCELADO", notas)}>
              Cancelar
            </Button>
            {notas !== notasGuardadas && (
              <Button variant="secondary" disabled={enviando} onClick={() => actualizar(turno.estado, notas)}>
                Guardar nota
              </Button>
            )}
          </div>
        </div>
      ) : (
        <>
          {turno.notasVet && (
            <div className="mt-3 rounded-lg bg-teal-50 p-3 text-sm leading-6 break-words text-[#134e4a]">
              <strong>🩺 Nota veterinaria</strong>
              <p className="whitespace-pre-wrap">{turno.notasVet}</p>
            </div>
          )}
          {activo && (
            <Button className="mt-3" variant="danger" disabled={enviando} onClick={() => actualizar("CANCELADO")}>
              Cancelar turno
            </Button>
          )}
        </>
      )}
    </Card>
  );
}
