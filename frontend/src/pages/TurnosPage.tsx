import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import type { Mascota, Servicio, Turno } from "../types";

export default function TurnosPage() {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [mascotaId, setMascotaId] = useState("");
  const [servicioId, setServicioId] = useState("");
  const [fechaHora, setFechaHora] = useState("");
  const [motivo, setMotivo] = useState("");
  const [error, setError] = useState("");

  async function cargarTodo() {
    const [resTurnos, resMascotas, resServicios] = await Promise.all([
      api.get<Turno[]>("/turnos"),
      api.get<Mascota[]>("/mascotas"),
      api.get<Servicio[]>("/servicios"),
    ]);
    setTurnos(resTurnos.data);
    setMascotas(resMascotas.data);
    setServicios(resServicios.data);
    if (resMascotas.data[0] && !mascotaId) setMascotaId(String(resMascotas.data[0].id));
    if (resServicios.data[0] && !servicioId) setServicioId(String(resServicios.data[0].id));
  }

  useEffect(() => {
    void api
      .get<Turno[]>("/turnos")
      .then(({ data }) => setTurnos(data));

    void api
      .get<Mascota[]>("/mascotas")
      .then(({ data }) => {
        setMascotas(data);
        if (data[0]) setMascotaId(String(data[0].id));
      });

    void api
      .get<Servicio[]>("/servicios")
      .then(({ data }) => {
        setServicios(data);
        if (data[0]) setServicioId(String(data[0].id));
      });
  }, []);

  async function handleReservar(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api.post("/turnos", { mascotaId, servicioId, fechaHora, motivo });
      setMotivo("");
      cargarTodo();
    } catch (err: any) {
      setError(err.response?.data?.error || "No se pudo reservar el turno");
    }
  }

  async function handleCancelar(id: number) {
    await api.patch(`/turnos/${id}`, { estado: "CANCELADO" });
    cargarTodo();
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "6px" }}>Mis turnos</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
        Reservá una nueva consulta o revisá el estado de tus próximos turnos.
      </p>

      {mascotas.length === 0 ? (
        <div className="card">
          Primero tenés que registrar una mascota en{" "}
          <Link to="/mascotas" style={{ color: "var(--primary)", fontWeight: 600 }}>
            Mis mascotas
          </Link>
          .
        </div>
      ) : (
        <form onSubmit={handleReservar} className="form-panel">
          <select className="input" value={mascotaId} onChange={(e) => setMascotaId(e.target.value)}>
            {mascotas.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nombre} ({m.especie})
              </option>
            ))}
          </select>

          <select className="input" value={servicioId} onChange={(e) => setServicioId(e.target.value)}>
            {servicios.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre} (${s.precio})
              </option>
            ))}
          </select>

          <input className="input" type="datetime-local" value={fechaHora} onChange={(e) => setFechaHora(e.target.value)} required />
          <input className="input" placeholder="Motivo / síntomas" value={motivo} onChange={(e) => setMotivo(e.target.value)} />

          <button type="submit" className="btn btn-primary">
            Solicitar turno
          </button>
        </form>
      )}

      {error && <div className="alert-error">{error}</div>}

      <div className="list-stack">
        {turnos.map((t) => (
          <div key={t.id} className="list-item">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <strong style={{ fontSize: "1.05rem" }}>{t.servicio.nombre}</strong>
                <span className={`badge badge-${t.estado}`}>{t.estado}</span>
              </div>
              <div style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>
                Mascota: <strong>{t.mascota.nombre}</strong> · 📅 {new Date(t.fechaHora).toLocaleString("es-AR")}
              </div>
              {t.motivo && <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginTop: "4px" }}>Motivo: {t.motivo}</div>}
              {t.notasVet && (
                <div style={{ fontSize: "0.88rem", color: "var(--primary-hover)", marginTop: "4px", fontWeight: 500 }}>
                  🩺 Nota veterinaria: {t.notasVet}
                </div>
              )}
            </div>

            {t.estado !== "CANCELADO" && t.estado !== "COMPLETADO" && (
              <button onClick={() => handleCancelar(t.id)} className="btn btn-danger btn-sm">
                Cancelar turno
              </button>
            )}
          </div>
        ))}
        {turnos.length === 0 && <p style={{ color: "var(--text-muted)" }}>No tenés turnos registrados.</p>}
      </div>
    </div>
  );
}