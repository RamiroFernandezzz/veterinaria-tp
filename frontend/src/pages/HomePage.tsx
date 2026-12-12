import { useEffect, useState } from "react";
import api from "../api";
import Icon from "../components/Icon";
import ServiceCard from "../components/ServiceCard";
import { shell } from "../components/styles";
import { ActionLink, Alert, Button } from "../components/UI";
import { useReservar } from "../hooks/useReservar";
import type { Servicio } from "../types";

const beneficios = [
  ["heart", "Atención cercana", "Escuchamos tus dudas y te acompañamos en cada consulta."],
  ["shield", "Cuidado preventivo", "Te ayudamos a anticiparte y cuidar su salud todo el año."],
  ["calendar", "Turnos simples", "Elegí el servicio, el día y la hora desde donde estés."],
] as const;

export default function HomePage() {
  const reservar = useReservar();
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [imagenFallo, setImagenFallo] = useState(false);

  useEffect(() => {
    api
      .get<Servicio[]>("/servicios")
      .then(({ data }) => setServicios(data))
      .catch(() => setError("No se pudieron cargar los servicios"))
      .finally(() => setCargando(false));
  }, []);

  return (
    <>
      <div className={`${shell} pt-6 md:pt-8`}>
        <section className="relative isolate grid overflow-hidden rounded-[18px] bg-linear-to-br from-[#105e59] via-deep to-[#14b8a6] text-white shadow-card md:min-h-[402px] md:grid-cols-[53%_47%]">
          <div className="relative z-10 flex flex-col items-start justify-center px-5 py-10 phone:px-7 sm:px-10 md:py-9 lg:pl-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#145e59] px-3 py-1.5 text-xs font-bold tracking-[0.11em] uppercase">
              <Icon name="paw" size={15} /> Salud y bienestar animal
            </span>
            <h1 className="mt-4 max-w-[520px] text-[clamp(2rem,4.5vw,3.35rem)] leading-[1.065] font-extrabold tracking-[-0.047em]">
              Atención veterinaria integral para tu mascota
            </h1>
            <p className="mt-4 max-w-[365px] text-[15px] leading-6 text-white">
              Cuidamos a tu mejor compañía en cada etapa de su vida, con un equipo que te escucha y te acompaña.
            </p>
            <Button variant="white" className="mt-6 px-4.5" onClick={() => reservar()}>
              <Icon name="calendar" size={18} />
              Reservar un turno ahora
              <Icon name="arrow" size={17} />
            </Button>
          </div>
          <div className="relative min-h-[235px] overflow-hidden bg-[#387970] md:min-h-full">
            {imagenFallo ? (
              <div
                role="img"
                aria-label="Ilustración de mascotas"
                className="absolute inset-0 grid place-items-center bg-linear-to-br from-[#266f64] to-[#95ba9e] text-white"
              >
                <Icon name="paw" size={90} />
              </div>
            ) : (
              <img
                src="/vet-hero.webp"
                alt="Un golden retriever y un gato atigrado en la clínica"
                onError={() => setImagenFallo(true)}
                className="absolute inset-0 size-full object-cover object-[50%_42%]"
              />
            )}
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0f4a42]/45 via-transparent to-transparent"
              aria-hidden="true"
            />
            <div className="absolute right-3.5 bottom-3.5 flex items-center gap-2 rounded-xl border border-white/60 bg-white px-3 py-2.5 text-sm font-bold text-[#115e59] sm:right-5 sm:bottom-5">
              <Icon name="heart" size={17} /> Cuidado con cariño
            </div>
          </div>
        </section>
      </div>

      <section className={`${shell} py-10 md:py-11`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-2">
          <div>
            <p className="mb-1.5 text-sm font-extrabold tracking-[0.11em] text-deep uppercase">Lo que hacemos</p>
            <h2 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-[34px]">Nuestros servicios</h2>
            <p className="mt-1.5 text-sm leading-6 text-muted sm:text-base">
              Todo lo que tu mascota necesita, en un solo lugar.
            </p>
          </div>
          <ActionLink to="/servicios" variant="outline">
            Ver todos los servicios <Icon name="arrow" size={17} />
          </ActionLink>
        </div>

        {error && (
          <div className="mb-4">
            <Alert kind="error">{error}</Alert>
          </div>
        )}

        {cargando ? (
          <p role="status" className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
            Cargando servicios...
          </p>
        ) : servicios.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {servicios.slice(0, 4).map((servicio) => (
              <ServiceCard key={servicio.id} servicio={servicio} home />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-line bg-white p-5 text-sm text-muted">
            Por el momento no hay servicios disponibles.
          </p>
        )}
      </section>

      <section className="border-y border-line bg-white">
        <div className={`${shell} py-10`}>
          <div className="mb-7 text-center">
            <p className="mb-2 text-sm font-extrabold tracking-[0.11em] text-deep uppercase">Por qué elegirnos</p>
            <h2 className="text-3xl font-extrabold tracking-tight">Cuidamos a tu mascota como vos</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {beneficios.map(([icono, titulo, descripcion]) => (
              <div key={titulo} className="grid justify-items-center gap-2 text-center">
                <span className="grid size-12 place-items-center rounded-xl bg-teal-50 text-deep">
                  <Icon name={icono} size={23} />
                </span>
                <h3 className="font-extrabold">{titulo}</h3>
                <p className="max-w-[260px] text-sm leading-6 text-muted">{descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={`${shell} py-9`}>
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-xl bg-mint p-6 sm:p-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#134e4a]">¿Cuándo nos vemos?</h2>
            <p className="mt-1 text-sm text-[#134e4a]">Reservá un turno y ocupate hoy de su bienestar.</p>
          </div>
          <Button onClick={() => reservar()}>
            Reservar un turno <Icon name="arrow" size={17} />
          </Button>
        </section>
      </div>
    </>
  );
}
