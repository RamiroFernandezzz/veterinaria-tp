export type Rol = "CLIENTE" | "ADMIN";
export type EstadoTurno = "PENDIENTE" | "CONFIRMADO" | "COMPLETADO" | "CANCELADO";

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  telefono?: string | null;
  rol: Rol;
}

export interface Servicio {
  id: number;
  nombre: string;
  descripcion?: string | null;
  precio: number;
  duracionMin: number;
}

export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza?: string | null;
  edad?: number | null;
  peso?: number | null;
  observaciones?: string | null;
  duenoId: number;
  dueno?: {
    id: number;
    nombre: string;
    email: string;
  };
}

export interface Turno {
  id: number;
  fechaHora: string;
  motivo?: string | null;
  estado: EstadoTurno;
  notasVet?: string | null;
  usuarioId: number;
  mascotaId: number;
  servicioId: number;
  mascota: Mascota;
  servicio: Servicio;
  usuario?: {
    id: number;
    nombre: string;
    email: string;
    telefono?: string | null;
  };
}