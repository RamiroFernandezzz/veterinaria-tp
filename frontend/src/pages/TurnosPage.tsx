import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";
import AppointmentItem from "../components/AppointmentItem";
import { control } from "../components/styles";
import { ActionLink, Alert, Button, Card, Empty, Input, PageHeading } from "../components/UI";
import { fechaLocal, mensajeError, money } from "../lib/format";
import type { EstadoTurno, Mascota, Servicio, Turno } from "../types";

export default function TurnosPage() {
  const [searchParams] = useSearchParams();
  const servicioParam = searchParams.get("servicio") ?? "";

  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [cargando, setCargando] = useState(true);

  const [servicioId, setServicioId] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  async function cargarTurnos() {
    const { data } = await api.get<Turno[]>("/turnos");
    setTurnos(data);
  }

  useEffect(() => {
    Promise.all([
      api.get<Turno[]>("/turnos"),
      api.get<Mascota[]>("/mascotas"),
      api.get<Servicio[]>("/servicios"),
    ])
      .then(([resTurnos, resMascotas, resServicios]) => {
        setTurnos(resTurnos.data);
        setMascotas(resMascotas.data);
        setServicios(resServicios.data);
        const match = resServicios.data.find((s) => String(s.id) === servicioParam);
        if (match) setServicioId(String(match.id));
      })
      .catch(() => setError("No se pudieron cargar los datos de turnos"))
      .finally(() => setCargando(false));
  }, [servicioParam]);

  async function handleReservar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const mascotaId = String(data.get("mascota") ?? "");
    const fechaHora = String(data.get("fechaHora") ?? "");
    const motivo = String(data.get("motivo") ?? "").trim();

    if (!mascotaId || !servicioId || !fechaHora || new Date(fechaHora).getTime() <= Date.now()) {
      setError("Seleccioná una mascota, un servicio y una fecha y hora futuras.");
      setAviso("");
      return;
    }

    setError("");
    setAviso("");
    setEnviando(true);
    try {
      await api.post("/turnos", { mascotaId, servicioId, fechaHora, motivo });
      form.reset();
      setServicioId("");
      await cargarTurnos();
      setAviso("Solicitaste un turno. Quedó pendiente de confirmación.");
    } catch (err) {
      setError(mensajeError(err, "No se pudo reservar el turno"));
    } finally {
      setEnviando(false);
    }
  }

  async function handleCancelar(id: number, estado: EstadoTurno) {
    setError("");
    setAviso("");
    try {
      await api.patch(`/turnos/${id}`, { estado });
      await cargarTurnos();
      setAviso("Cancelaste el turno.");
    } catch (err) {
      setError(mensajeError(err, "No se pudo cancelar el turno"));
    }
  }

  return (
    <>
      <PageHeading
        title="Mis Turnos"
        description="Solicitá un turno y consultá el estado de tus próximas visitas."
      />

      <Card className="mb-7 p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-extrabold">Reservá un turno</h2>
        {cargando ? (
          <p role="status" className="text-sm text-muted">
            Cargando formulario...
          </p>
        ) : !mascotas.length ? (
          <>
            <Alert>Para reservar un turno, primero cargá una mascota.</Alert>
            <ActionLink variant="outline" className="mt-3" to="/mascotas">
              Ir a Mis Mascotas
            </ActionLink>
          </>
        ) : (
          <form onSubmit={handleReservar} className="grid gap-4">
            {error && <Alert kind="error">{error}</Alert>}
            {!servicios.length && <Alert>No hay servicios disponibles para reservar.</Alert>}
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Mascota">
                <select className={control} name="mascota" required defaultValue="">
                  <option value="" disabled>
                    Elegí una mascota
                  </option>
                  {mascotas.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nombre} · {m.especie}
                    </option>
                  ))}
                </select>
              </Input>
              <Input label="Servicio">
                <select
                  className={control}
                  name="servicio"
                  required
                  value={servicioId}
                  onChange={(e) => setServicioId(e.target.value)}
                >
                  <option value="" disabled>
                    Elegí un servicio
                  </option>
                  {servicios.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.nombre} · {money(s.precio)}
                    </option>
                  ))}
                </select>
              </Input>
            </div>
            <Input label="Fecha y hora">
              <input
                className={`${control} min-w-0 max-w-full sm:w-fit`}
                type="datetime-local"
                name="fechaHora"
                min={fechaLocal()}
                required
              />
            </Input>
            <Input label="Motivo / síntomas">
              <textarea
                className={control}
                name="motivo"
                rows={3}
                placeholder="Contanos el motivo de la visita."
              />
            </Input>
            <Button type="submit" className="justify-self-start" loading={enviando} disabled={!servicios.length}>
              Solicitar turno
            </Button>
          </form>
        )}
      </Card>

      <section className="grid gap-3">
        <h2 className="text-xl font-extrabold">Tus turnos</h2>
        {aviso && <Alert kind="success">{aviso}</Alert>}
        {!mascotas.length && error && <Alert kind="error">{error}</Alert>}
        {cargando ? (
          <p role="status" className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
            Cargando turnos...
          </p>
        ) : turnos.length ? (
          turnos.map((turno) => (
            <AppointmentItem
              key={turno.id}
              turno={turno}
              onActualizar={(estado) => handleCancelar(turno.id, estado)}
            />
          ))
        ) : (
          <Empty
            icon="calendar"
            title="Todavía no tenés turnos"
            description="Cuando solicites un turno, vas a poder seguir su estado acá."
          />
        )}
      </section>
    </>
  );
}
