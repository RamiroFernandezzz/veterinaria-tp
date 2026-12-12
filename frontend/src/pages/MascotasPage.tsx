import { useEffect, useState } from "react";
import api from "../api";
import Icon from "../components/Icon";
import PetForm from "../components/PetForm";
import type { NuevaMascota } from "../components/PetForm";
import { Alert, Button, Card, Empty, PageHeading } from "../components/UI";
import { iconoEspecie, mensajeError } from "../lib/format";
import type { Mascota } from "../types";

export default function MascotasPage() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [cargando, setCargando] = useState(true);
  const [eliminandoId, setEliminandoId] = useState<number | null>(null);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  async function cargarMascotas() {
    const { data } = await api.get<Mascota[]>("/mascotas");
    setMascotas(data);
  }

  useEffect(() => {
    api
      .get<Mascota[]>("/mascotas")
      .then(({ data }) => setMascotas(data))
      .catch(() => setError("No se pudieron cargar tus mascotas"))
      .finally(() => setCargando(false));
  }, []);

  async function handleAgregar(datos: NuevaMascota) {
    setAviso("");
    setError("");
    try {
      await api.post("/mascotas", datos);
      await cargarMascotas();
      setAviso(`Agregaste a ${datos.nombre}.`);
    } catch (err) {
      throw new Error(mensajeError(err, "No se pudo registrar la mascota"));
    }
  }

  async function handleEliminar(mascota: Mascota) {
    setEliminandoId(mascota.id);
    setAviso("");
    setError("");
    try {
      await api.delete(`/mascotas/${mascota.id}`);
      await cargarMascotas();
      setAviso(`Eliminaste a ${mascota.nombre}.`);
    } catch (err) {
      setError(mensajeError(err, "No se pudo eliminar la mascota"));
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <>
      <PageHeading
        title="Mis Mascotas"
        description="Cargá los datos de tus mascotas para tenerlos a mano cuando reserves un turno."
      />

      {aviso && (
        <div className="mb-5">
          <Alert kind="success">{aviso}</Alert>
        </div>
      )}
      {error && (
        <div className="mb-5">
          <Alert kind="error">{error}</Alert>
        </div>
      )}

      <div className="grid items-start gap-5 md:grid-cols-[1fr_1fr]">
        <PetForm onAgregar={handleAgregar} />

        <section className="grid gap-3">
          <h2 className="text-xl font-extrabold">Tus mascotas</h2>
          {cargando ? (
            <p role="status" className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
              Cargando mascotas...
            </p>
          ) : mascotas.length ? (
            mascotas.map((m) => (
              <Card key={m.id} className="flex flex-wrap items-start justify-between gap-3 p-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-50 text-deep">
                    <Icon name={iconoEspecie(m.especie)} size={24} />
                  </span>
                  <div className="min-w-0 text-sm leading-6 break-words text-muted">
                    <h3 className="text-base font-extrabold text-ink">{m.nombre}</h3>
                    <p>
                      {[
                        m.especie,
                        m.raza,
                        m.edad !== null && m.edad !== undefined && `${m.edad} ${m.edad === 1 ? "año" : "años"}`,
                        m.peso !== null && m.peso !== undefined && `${m.peso} kg`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    {m.observaciones && <p>{m.observaciones}</p>}
                  </div>
                </div>
                <Button
                  variant="danger"
                  loading={eliminandoId === m.id}
                  aria-label={`Eliminar a ${m.nombre}`}
                  onClick={() => handleEliminar(m)}
                >
                  Eliminar
                </Button>
              </Card>
            ))
          ) : (
            <Empty
              title="Todavía no cargaste mascotas"
              description="Agregá tu primera mascota para poder reservar un turno."
            />
          )}
        </section>
      </div>
    </>
  );
}
