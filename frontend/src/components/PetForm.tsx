import { useState } from "react";
import type { FormEvent } from "react";
import Icon from "./Icon";
import { control } from "./styles";
import { Alert, Button, Card, Input } from "./UI";

export interface NuevaMascota {
  nombre: string;
  especie: string;
  raza: string;
  edad: string;
  peso: string;
  observaciones: string;
}

interface Props {
  onAgregar: (mascota: NuevaMascota) => Promise<void>;
}

export default function PetForm({ onAgregar }: Props) {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const nombre = get("nombre");
    const especie = get("especie");
    if (!nombre || !especie) return;

    setError("");
    setEnviando(true);
    try {
      await onAgregar({
        nombre,
        especie,
        raza: get("raza"),
        edad: get("edad"),
        peso: get("peso"),
        observaciones: get("observaciones"),
      });
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo registrar la mascota");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-4 text-xl font-extrabold">Cargá una mascota</h2>
      <form onSubmit={handleSubmit} className="grid gap-4">
        {error && <Alert kind="error">{error}</Alert>}
        <div className="grid gap-3 phone:grid-cols-2">
          <Input label="Nombre *">
            <input className={control} name="nombre" required pattern=".*\S.*" />
          </Input>
          <Input label="Especie *">
            <select className={control} name="especie" defaultValue="" required>
              <option value="" disabled>
                Elegí una especie
              </option>
              {["Perro", "Gato", "Otra"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Input>
        </div>
        <Input label="Raza">
          <input className={control} name="raza" />
        </Input>
        <div className="grid gap-3 phone:grid-cols-2">
          <Input label="Edad en años">
            <input className={control} name="edad" type="number" min="0" step="1" />
          </Input>
          <Input label="Peso en kg">
            <input className={control} name="peso" type="number" min="0" step="0.1" />
          </Input>
        </div>
        <Input label="Observaciones">
          <textarea className={control} name="observaciones" rows={3} />
        </Input>
        <Button type="submit" loading={enviando}>
          <Icon name="plus" size={18} />
          Agregar mascota
        </Button>
      </form>
    </Card>
  );
}
