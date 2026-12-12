import { useEffect, useRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import type { LinkProps } from "react-router-dom";
import type { EstadoTurno } from "../types";
import Icon from "./Icon";
import { buttonClass, estadoClase } from "./styles";
import type { Variant } from "./styles";

/** Enlace con apariencia de botón. */
export function ActionLink({
  variant = "primary",
  className = "",
  ...props
}: Omit<LinkProps, "className"> & { variant?: Variant; className?: string }) {
  return <Link {...props} className={`${buttonClass(variant)} ${className}`} />;
}

export function Button({
  variant = "primary",
  className = "",
  loading,
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; loading?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={`${buttonClass(variant)} ${className}`}
    >
      {loading ? (
        <>
          <span
            className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
            aria-hidden="true"
          />{" "}
          Cargando…
        </>
      ) : (
        children
      )}
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-line bg-white shadow-card ${className}`}>{children}</div>;
}

/** Campo con etiqueta accesible: envuelve el control (input, select o textarea). */
export function Input({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-semibold text-ink">
      {label}
      {children}
    </label>
  );
}

export function Badge({ estado }: { estado: EstadoTurno }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${estadoClase[estado]}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {estado}
    </span>
  );
}

export function Alert({
  children,
  kind = "info",
}: {
  children: ReactNode;
  kind?: "info" | "error" | "success";
}) {
  const colores =
    kind === "error"
      ? "border-red-200 bg-red-50 text-red-800"
      : kind === "success"
        ? "border-green-200 bg-green-50 text-green-800"
        : "border-sky-200 bg-sky-50 text-sky-900";
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${colores}`}
    >
      <Icon name={kind === "success" ? "check" : "info"} size={18} />
      <div>{children}</div>
    </div>
  );
}

export function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      aria-labelledby="dialog-title"
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-xl bg-white p-5 text-ink shadow-xl backdrop:bg-slate-950/45 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id="dialog-title" className="text-xl font-extrabold">
          {title}
        </h2>
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar"
          className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-slate-100"
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

export function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted sm:text-base">{description}</p>
      </div>
      {action}
    </header>
  );
}

export function Empty({
  title,
  description,
  icon = "paw",
}: {
  title: string;
  description: string;
  icon?: string;
}) {
  return (
    <Card className="grid justify-items-center gap-2 p-8 text-center">
      <span className="mb-1 grid size-11 place-items-center rounded-xl bg-teal-50 text-deep">
        <Icon name={icon} />
      </span>
      <h3 className="font-bold">{title}</h3>
      <p className="text-sm leading-6 text-muted">{description}</p>
    </Card>
  );
}
