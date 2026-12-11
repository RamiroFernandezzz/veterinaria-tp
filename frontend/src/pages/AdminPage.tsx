import { useEffect, useState } from "react";
import api from "../api";
import type { EstadoTurno, Turno } from "../types";

export default function AdminPage() {
  const [turnos, setTurnos] = useState<Turno[]>([]);
  const [notasPorTurno, setNotasPorTurno] = useState<Record<number, string>>({});

  async function cargarTurnos() {
    const { data } = await api.get<Turno[]>("/turnos");
    setTurnos(data);
    const notasIniciales: Record<number, string> = {};
    data.forEach((t) => {
      notasIniciales[t.id] = t.notasVet || "";
    });
    setNotasPorTurno(notasIniciales);
  }

  useEffect(() => {
    void api.get<Turno[]>("/turnos").then(({ data }) => {
      setTurnos(data);
      const notasIniciales: Record<number, string> = {};
      data.forEach((t) => {
        notasIniciales[t.id] = t.notasVet || "";
      });
      setNotasPorTurno(notasIniciales);
    });
  }, []);

  async function actualizarTurno(id: number, estado: EstadoTurno) {
    await api.patch(`/turnos/${id}`, {
      estado,
      notasVet: notasPorTurno[id] ?? "",
    });
    cargarTurnos();
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "6px" }}>Panel Veterinario — Agenda de Turnos</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
        Confirmá, completá o cancelá turnos y agregá observaciones clínicas para los dueños.
      </p>

      <div className="list-stack">
        {turnos.map((t) => (
          <div key={t.id} className="card" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
              <div>
                <strong style={{ fontSize: "1.08rem" }}>{t.servicio.nombre}</strong> — Mascota:{" "}
                <strong>{t.mascota.nombre}</strong> ({t.mascota.especie})
              </div>
              <span className={`badge badge-${t.estado}`}>{t.estado}</span>
            </div>

            <div style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
              Dueño: <strong>{t.usuario?.nombre}</strong> ({t.usuario?.email}) · 📅{" "}
              {new Date(t.fechaHora).toLocaleString("es-AR")}
            </div>

            {t.motivo && <div style={{ fontSize: "0.9rem" }}>Motivo: {t.motivo}</div>}

            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center", marginTop: "4px" }}>
              <input
                className="input"
                placeholder="Notas veterinarias / diagnóstico"
                value={notasPorTurno[t.id] ?? ""}
                onChange={(e) => setNotasPorTurno({ ...notasPorTurno, [t.id]: e.target.value })}
                style={{ flex: 1, minWidth: "240px" }}
              />
              <button onClick={() => actualizarTurno(t.id, "CONFIRMADO")} className="btn btn-info btn-sm">
                Confirmar
              </button>
              <button onClick={() => actualizarTurno(t.id, "COMPLETADO")} className="btn btn-success btn-sm">
                Completar
              </button>
              <button onClick={() => actualizarTurno(t.id, "CANCELADO")} className="btn btn-danger btn-sm">
                Cancelar
              </button>
            </div>
          </div>
        ))}
        {turnos.length === 0 && <p style={{ color: "var(--text-muted)" }}>No hay turnos en el sistema.</p>}
      </div>
    </div>
  );
}