/** Clases compartidas del sistema de diseño (extraídas del diseño de Figma). */

/** Ancho máximo de contenido: 1068px - 2 × 24px de padding = 1020px útiles. */
export const shell = "mx-auto w-full max-w-[1068px] px-4 phone:px-5 lg:px-6";

export const control =
  "min-h-11 min-w-0 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink placeholder:text-muted disabled:bg-slate-100 focus-visible:outline-deep";

const variantes = {
  primary: "bg-deep text-white hover:bg-[#105e58]",
  secondary: "bg-slate-100 text-ink hover:bg-slate-200",
  danger: "bg-red-100 text-red-800 hover:bg-red-200",
  info: "bg-sky-100 text-sky-800 hover:bg-sky-200",
  success: "bg-green-100 text-green-800 hover:bg-green-200",
  white: "bg-white text-[#115e59] hover:bg-mint",
  outline: "border border-line bg-white text-deep hover:bg-teal-50",
};

export type Variant = keyof typeof variantes;

export const buttonClass = (variant: Variant) =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-center text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-muted ${variantes[variant]}`;

/** Colores de cada estado de turno. */
export const estadoClase = {
  PENDIENTE: "bg-[#fef3c7] text-[#b45309]",
  CONFIRMADO: "bg-[#e0f2fe] text-[#0369a1]",
  COMPLETADO: "bg-[#dcfce7] text-[#15803d]",
  CANCELADO: "bg-[#fee2e2] text-[#b91c1c]",
};
