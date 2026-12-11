import { useEffect, useState, type FormEvent } from "react";
import api from "../api";
import type { Mascota } from "../types";

export default function MascotasPage() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [nombre, setNombre] = useState("");
  const [especie, setEspecie] = useState("Perro");
  const [raza, setRaza] = useState("");
  const [edad, setEdad] = useState("");
  const [peso, setPeso] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function cargarMascotas() {
    const { data } = await api.get<Mascota[]>("/mascotas");
    setMascotas(data);
  }

  useEffect(() => {
    void api.get<Mascota[]>("/mascotas").then(({ data }) => setMascotas(data));
  }, []);

  async function handleCrear(e: FormEvent) {
    e.preventDefault();
    setMensaje("");
    await api.post("/mascotas", { nombre, especie, raza, edad, peso, observaciones });
    setNombre("");
    setRaza("");
    setEdad("");
    setPeso("");
    setObservaciones("");
    setMensaje("Mascota registrada correctamente.");
    cargarMascotas();
  }

  async function handleEliminar(id: number) {
    await api.delete(`/mascotas/${id}`);
    cargarMascotas();
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: "6px" }}>Mis mascotas</h2>
      <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
        Administrá las fichas de tus mascotas para sacar turnos más rápido.
      </p>

      {mensaje && <div className="alert-success">{mensaje}</div>}

      <form onSubmit={handleCrear} className="form-panel">
        <input className="input" placeholder="Nombre *" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        <input className="input" placeholder="Especie (Perro, Gato...) *" value={especie} onChange={(e) => setEspecie(e.target.value)} required />
        <input className="input" placeholder="Raza" value={raza} onChange={(e) => setRaza(e.target.value)} />
        <input className="input" type="number" placeholder="Edad (años)" value={edad} onChange={(e) => setEdad(e.target.value)} />
        <input className="input" type="number" step="0.1" placeholder="Peso (kg)" value={peso} onChange={(e) => setPeso(e.target.value)} />
        <input className="input" placeholder="Observaciones" value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />
        <button type="submit" className="btn btn-primary">
          + Agregar mascota
        </button>
      </form>

      <div className="list-stack">
        {mascotas.map((m) => (
          <div key={m.id} className="list-item">
            <div>
              <strong style={{ fontSize: "1.05rem" }}>🐶 {m.nombre}</strong>{" "}
              <span style={{ color: "var(--text-muted)" }}>
                — {m.especie} {m.raza ? `(${m.raza})` : ""}
              </span>
              <div style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginTop: "4px" }}>
                {m.edad !== null ? `Edad: ${m.edad} años · ` : ""}
                {m.peso !== null ? `Peso: ${m.peso} kg · ` : ""}
                {m.observaciones || "Sin observaciones"}
              </div>
            </div>
            <button onClick={() => handleEliminar(m.id)} className="btn btn-danger btn-sm">
              Eliminar
            </button>
          </div>
        ))}
        {mascotas.length === 0 && <p style={{ color: "var(--text-muted)" }}>Todavía no cargaste mascotas.</p>}
      </div>
    </div>
  );
}