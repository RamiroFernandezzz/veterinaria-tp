import { useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { control } from "./styles";
import { Alert, Button, Card, Input } from "./UI";

export interface DatosAcceso {
  nombre: string;
  email: string;
  telefono: string;
  password: string;
}

interface Props {
  registro?: boolean;
  /** Debe lanzar un error con el mensaje a mostrar si el acceso falla. */
  onSubmit: (datos: DatosAcceso) => Promise<void>;
}

/** Tarjeta centrada de inicio de sesión / registro. */
export default function AuthCard({ registro = false, onSubmit }: Props) {
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const texto = (campo: string) => String(form.get(campo) ?? "").trim();
    setError("");
    setEnviando(true);
    try {
      await onSubmit({
        nombre: texto("nombre"),
        email: texto("email").toLowerCase(),
        telefono: texto("telefono"),
        password: String(form.get("password") ?? ""),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo completar la operación");
      setEnviando(false);
    }
  }

  return (
    <Card className="mx-auto max-w-[470px] p-5 sm:p-8">
      <div className="mb-6 text-center">
        <span className="mx-auto mb-3 grid size-12 place-items-center rounded-xl bg-mint text-deep">
          <Icon name="paw" size={25} />
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight">{registro ? "Creá tu cuenta" : "Iniciá sesión"}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          {registro
            ? "Registrate para gestionar tus mascotas y reservar turnos."
            : "Accedé para gestionar tus mascotas y turnos."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4">
        {error && <Alert kind="error">{error}</Alert>}
        {registro && (
          <Input label="Nombre">
            <input
              name="nombre"
              autoComplete="name"
              required
              pattern=".*\S.*"
              className={control}
              placeholder="Tu nombre"
            />
          </Input>
        )}
        <Input label="Email">
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            className={control}
            placeholder="vos@ejemplo.com"
          />
        </Input>
        {registro && (
          <Input label="Teléfono (opcional)">
            <input name="telefono" type="tel" autoComplete="tel" className={control} placeholder="11 1234-5678" />
          </Input>
        )}
        <Input label="Contraseña">
          <input
            name="password"
            type="password"
            autoComplete={registro ? "new-password" : "current-password"}
            required
            className={control}
            placeholder="Tu contraseña"
          />
        </Input>
        <Button type="submit" loading={enviando}>
          {registro ? "Crear cuenta" : "Ingresar"}
        </Button>
      </form>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-1.5 text-center text-sm text-muted">
        {registro ? "¿Ya tenés cuenta?" : "¿Todavía no tenés cuenta?"}{" "}
        <Link
          className="inline-flex min-h-11 items-center font-bold text-deep underline-offset-4 hover:underline"
          to={registro ? "/login" : "/registro"}
        >
          {registro ? "Iniciá sesión" : "Registrate"}
        </Link>
      </p>
    </Card>
  );
}
