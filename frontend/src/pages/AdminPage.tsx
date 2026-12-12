import { useEffect, useMemo, useState } from "react";
import api from "../api";
import AppointmentItem from "../components/AppointmentItem";
import { control } from "../components/styles";
import { Alert, Empty, Input, PageHeading } from "../components/UI";
import { mensajeError } from "../lib/format";
import type { EstadoTurno, Turno } from "../types";

const ESTADOS: EstadoTurno[] = ["PENDIENTE", "CONFIRMADO", "COMPLETADO", "CANCELADO"];

export default function AdminPage() {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtro, setFiltro] = useState<EstadoTurno | "">("");
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  async function cargarTurnos() {
    const { data } = await api.get<Turno[]>("/turnos");
    setTurnos(data);
  }

  useEffect(() => {
    api
      .get<Turno[]>("/turnos")
      .then(({ data }) => setTurnos(data))
      .catch(() => setError("No se pudo cargar la agenda de turnos"))
      .finally(() => setCargando(false));
  }, []);

  const visibles = useMemo(
    () =>
      turnos
        .filter((t) => !filtro || t.estado === filtro)
        .sort((a, b) => new Date(a.fechaHora).getTime() - new Date(b.fechaHora).getTime()),
    [turnos, filtro],
  );

  async function handleActualizar(id: number, estado: EstadoTurno, notasVet?: string) {
    setAviso("");
    setError("");
    try {
      await api.patch(`/turnos/${id}`, {
        estado,
        notasVet: notasVet === undefined ? undefined : notasVet.trim() || null,
      });
      await cargarTurnos();
      setAviso("Guardaste los cambios del turno.");
    } catch (err) {
      setError(mensajeError(err, "No se pudo actualizar el turno"));
    }
  }

  return (
    <>
      <PageHeading
        title="Panel Veterinario"
        description="Consultá la agenda, actualizá el estado de los turnos y registrá tus notas."
      />

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">Agenda de turnos</h2>
          <p className="mt-1 text-sm text-muted" aria-live="polite">
            {visibles.length} {visibles.length === 1 ? "turno" : "turnos"}
          </p>
        </div>
        <div className="w-full sm:w-56">
          <Input label="Filtrar por estado">
            <select
              className={control}
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as EstadoTurno | "")}
            >
              <option value="">Todos los estados</option>
              {ESTADOS.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </Input>
        </div>
      </div>

      <div className="grid gap-3">
        {aviso && <Alert kind="success">{aviso}</Alert>}
        {error && <Alert kind="error">{error}</Alert>}

        {cargando ? (
          <p role="status" className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
            Cargando agenda...
          </p>
        ) : visibles.length ? (
          visibles.map((turno) => (
            <AppointmentItem
              key={turno.id}
              turno={turno}
              admin
              onActualizar={(estado, notas) => handleActualizar(turno.id, estado, notas)}
            />
          ))
        ) : (
          <Empty
            icon="calendar"
            title="No hay turnos para mostrar"
            description="Probá con otro estado o revisá la agenda más tarde."
          />
        )}
      </div>
    </>
  );
}
