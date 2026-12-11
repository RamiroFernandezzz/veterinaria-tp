import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import type { Servicio } from "../types";

export default function HomePage() {
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get<Servicio[]>("/servicios")
      .then(({ data }) => setServicios(data))
      .catch(() => setError("No se pudieron cargar los servicios"))
      .finally(() => setCargando(false));
  }, []);

  return (
    <div className="container">
      <header className="hero">
        <h1>Atención veterinaria integral para tu mascota</h1>
        <p>
          Consultas clínicas, vacunación, laboratorio y peluquería con reserva de turnos online en pocos clics.
        </p>
        <Link to="/turnos" className="btn btn-white">
          Reservar un turno ahora
        </Link>
      </header>

      <h2 style={{ fontSize: "1.4rem", marginBottom: "4px" }}>Nuestros servicios</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "16px" }}>
        Conocé las prestaciones disponibles y sus valores estimados.
      </p>

      {cargando && <p>Cargando servicios...</p>}
      {error && <div className="alert-error">{error}</div>}

      <div className="grid-cards">
        {servicios.map((srv) => (
          <div key={srv.id} className="card">
            <h3 style={{ fontSize: "1.15rem", marginBottom: "8px" }}>{srv.nombre}</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", minHeight: "42px" }}>
              {srv.descripcion || "Atención veterinaria profesional."}
            </p>
            <div className="price-tag">${srv.precio.toLocaleString("es-AR")}</div>
            <small style={{ color: "var(--text-muted)" }}>⏱ Duración aprox.: {srv.duracionMin} min</small>
          </div>
        ))}
      </div>
    </div>
  );
}