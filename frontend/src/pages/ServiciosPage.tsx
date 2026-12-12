import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import api from "../api";
import Icon from "../components/Icon";
import ServiceCard from "../components/ServiceCard";
import { control } from "../components/styles";
import { Alert, Button, Empty, Input, Modal, PageHeading } from "../components/UI";
import { useAuth } from "../context/auth";
import { useReservar } from "../hooks/useReservar";
import { mensajeError, normalizar } from "../lib/format";
import type { Servicio } from "../types";

type Orden = "name" | "asc" | "desc" | "duration";

export default function ServiciosPage() {
  const { usuario } = useAuth();
  const reservar = useReservar();
  const esAdmin = usuario?.rol === "ADMIN";

  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [cargando, setCargando] = useState(true);
  const [query, setQuery] = useState("");
  const [orden, setOrden] = useState<Orden>("name");

  const [editando, setEditando] = useState<Servicio | "new" | null>(null);
  const [eliminando, setEliminando] = useState<Servicio | null>(null);
  const [guardando, setGuardando] = useState(false);
  const [eliminandoBusy, setEliminandoBusy] = useState(false);

  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");

  async function cargarServicios() {
    const { data } = await api.get<Servicio[]>("/servicios");
    setServicios(data);
  }

  useEffect(() => {
    api
      .get<Servicio[]>("/servicios")
      .then(({ data }) => setServicios(data))
      .catch(() => setError("No se pudieron cargar los servicios"))
      .finally(() => setCargando(false));
  }, []);

  const resultados = useMemo(() => {
    const q = normalizar(query.trim());
    return servicios
      .filter((s) => normalizar(`${s.nombre} ${s.descripcion ?? ""}`).includes(q))
      .sort((a, b) => {
        const alfabetico = a.nombre.localeCompare(b.nombre, "es-AR");
        const porOrden =
          orden === "asc"
            ? a.precio - b.precio
            : orden === "desc"
              ? b.precio - a.precio
              : orden === "duration"
                ? a.duracionMin - b.duracionMin
                : 0;
        return porOrden || alfabetico;
      });
  }, [servicios, query, orden]);

  const actual = editando === "new" ? null : editando;

  function abrirModal(objetivo: Servicio | "new") {
    setModalError("");
    setError("");
    setEditando(objetivo);
  }

  async function handleGuardar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nombre = String(data.get("nombre") ?? "").trim();
    const descripcion = String(data.get("descripcion") ?? "").trim();
    const precio = Number(data.get("precio"));
    const duracionMin = Number(data.get("duracionMin"));
    if (!nombre) return;

    setGuardando(true);
    setModalError("");
    setAviso("");
    try {
      const payload = {
        nombre,
        descripcion: descripcion || null,
        precio,
        duracionMin: duracionMin || 30,
      };
      if (actual) {
        await api.put(`/servicios/${actual.id}`, payload);
        setAviso("Guardaste los cambios del servicio.");
      } else {
        await api.post("/servicios", payload);
        setAviso("Creaste un nuevo servicio.");
      }
      await cargarServicios();
      setEditando(null);
    } catch (err) {
      setModalError(mensajeError(err, "No se pudo guardar el servicio"));
    } finally {
      setGuardando(false);
    }
  }

  async function handleConfirmarEliminar() {
    if (!eliminando) return;
    setEliminandoBusy(true);
    setModalError("");
    setAviso("");
    try {
      await api.delete(`/servicios/${eliminando.id}`);
      await cargarServicios();
      setEliminando(null);
      setAviso("Eliminaste el servicio del catálogo.");
    } catch (err) {
      setModalError(mensajeError(err, "No se pudo eliminar el servicio"));
    } finally {
      setEliminandoBusy(false);
    }
  }

  return (
    <>
      <PageHeading
        title="Servicios"
        description="Encontrá la atención que necesita tu mascota y elegí el mejor momento para visitarnos."
        action={
          esAdmin && (
            <Button onClick={() => abrirModal("new")}>
              <Icon name="plus" size={18} />
              Nuevo servicio
            </Button>
          )
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_235px]">
        <label className="relative block">
          <span className="sr-only">Buscar servicio</span>
          <span className="pointer-events-none absolute top-3 left-3 text-muted">
            <Icon name="search" size={18} />
          </span>
          <input
            type="search"
            placeholder="Buscar servicio..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={`${control} pl-10`}
          />
        </label>
        <label>
          <span className="sr-only">Ordenar servicios</span>
          <select className={control} value={orden} onChange={(e) => setOrden(e.target.value as Orden)}>
            <option value="name">Nombre A-Z</option>
            <option value="asc">Precio menor a mayor</option>
            <option value="desc">Precio mayor a menor</option>
            <option value="duration">Duración</option>
          </select>
        </label>
      </div>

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

      {cargando ? (
        <p role="status" className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
          Cargando servicios...
        </p>
      ) : resultados.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resultados.map((servicio) => (
            <ServiceCard
              key={servicio.id}
              servicio={servicio}
              onReservar={reservar}
              onEditar={() => abrirModal(servicio)}
              onEliminar={() => {
                setModalError("");
                setEliminando(servicio);
              }}
            />
          ))}
        </div>
      ) : (
        <Empty
          icon="search"
          title={servicios.length ? "Sin resultados" : "No hay servicios disponibles"}
          description={
            servicios.length
              ? "Probá con otro nombre o palabra clave."
              : "Los servicios aparecerán acá cuando se carguen."
          }
        />
      )}

      {editando && (
        <Modal title={actual ? "Editar servicio" : "Nuevo servicio"} close={() => setEditando(null)}>
          <form className="grid gap-4" onSubmit={handleGuardar}>
            {modalError && <Alert kind="error">{modalError}</Alert>}
            <Input label="Nombre">
              <input
                name="nombre"
                className={control}
                defaultValue={actual?.nombre ?? ""}
                required
                pattern=".*\S.*"
              />
            </Input>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Precio ($)">
                <input
                  name="precio"
                  className={control}
                  type="number"
                  min="0"
                  step="0.01"
                  defaultValue={actual?.precio ?? ""}
                  required
                />
              </Input>
              <Input label="Duración en min">
                <input
                  name="duracionMin"
                  className={control}
                  type="number"
                  min="1"
                  defaultValue={actual?.duracionMin ?? 30}
                  required
                />
              </Input>
            </div>
            <Input label="Descripción">
              <textarea name="descripcion" className={control} defaultValue={actual?.descripcion ?? ""} rows={3} />
            </Input>
            <div className="flex flex-wrap justify-end gap-2">
              <Button variant="secondary" disabled={guardando} onClick={() => setEditando(null)}>
                Cancelar
              </Button>
              <Button type="submit" loading={guardando}>
                {actual ? "Guardar cambios" : "Crear servicio"}
              </Button>
            </div>
          </form>
        </Modal>
      )}

      {eliminando && (
        <Modal title="Eliminar servicio" close={() => setEliminando(null)}>
          {modalError && (
            <div className="mb-4">
              <Alert kind="error">{modalError}</Alert>
            </div>
          )}
          <p className="mb-5 text-sm leading-6 text-muted">
            ¿Querés eliminar <strong>{eliminando.nombre}</strong> del catálogo? Si tiene turnos asociados no se va a
            poder eliminar.
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <Button variant="secondary" disabled={eliminandoBusy} onClick={() => setEliminando(null)}>
              Cancelar
            </Button>
            <Button variant="danger" loading={eliminandoBusy} onClick={handleConfirmarEliminar}>
              Eliminar
            </Button>
          </div>
        </Modal>
      )}
    </>
  );
}
