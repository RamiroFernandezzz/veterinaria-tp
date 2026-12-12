import { isAxiosError } from "axios";

export const money = (n: number) => `$${new Intl.NumberFormat("es-AR").format(n)}`;

export const fechaTurno = (iso: string) =>
  new Intl.DateTimeFormat("es-AR", { dateStyle: "long", timeStyle: "short" }).format(new Date(iso));

/** Fecha/hora local en formato `YYYY-MM-DDTHH:mm` (valor mínimo para `datetime-local`). */
export function fechaLocal(date = new Date()) {
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

export function normalizar(texto: string) {
  return texto
    .toLocaleLowerCase("es-AR")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/** El backend no guarda un ícono por servicio: se deduce del nombre (solo presentación). */
export function iconoServicio(nombre: string) {
  const n = normalizar(nombre);
  if (/vacun|desparas/.test(n)) return "syringe";
  if (/ban[oi]|peluquer/.test(n)) return "scissors";
  if (/analisis|laboratorio/.test(n)) return "flask";
  return "stethoscope";
}

export function iconoEspecie(especie: string) {
  const e = normalizar(especie);
  return e === "gato" ? "cat" : e === "perro" ? "dog" : "paw";
}

export function mensajeError(err: unknown, porDefecto: string) {
  if (isAxiosError(err)) return err.response?.data?.error || porDefecto;
  return porDefecto;
}
