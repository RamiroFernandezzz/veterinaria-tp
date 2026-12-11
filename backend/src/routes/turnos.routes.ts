import { Router, Request, Response } from "express";
import prisma from "../prisma.js";
import { verificarToken } from "../middleware/auth.js";

const router = Router();
router.use(verificarToken);

router.get("/", async (req: Request, res: Response) => {
  try {
    const where = req.usuario!.rol === "ADMIN" ? {} : { usuarioId: req.usuario!.id };
    const turnos = await prisma.turno.findMany({
      where,
      include: {
        mascota: true,
        servicio: true,
        usuario: { select: { id: true, nombre: true, email: true, telefono: true } },
      },
      orderBy: { fechaHora: "asc" },
    });
    res.json(turnos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener turnos" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { mascotaId, servicioId, fechaHora, motivo } = req.body as {
      mascotaId?: number | string;
      servicioId?: number | string;
      fechaHora?: string;
      motivo?: string;
    };

    if (!mascotaId || !servicioId || !fechaHora) {
      return res.status(400).json({ error: "Mascota, servicio y fecha/hora son obligatorios" });
    }

    const mascota = await prisma.mascota.findUnique({ where: { id: Number(mascotaId) } });
    if (!mascota) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    if (mascota.duenoId !== req.usuario!.id && req.usuario!.rol !== "ADMIN") {
      return res.status(403).json({ error: "Esa mascota no te pertenece" });
    }

    const turno = await prisma.turno.create({
      data: {
        fechaHora: new Date(fechaHora),
        motivo: motivo || null,
        usuarioId: req.usuario!.id,
        mascotaId: Number(mascotaId),
        servicioId: Number(servicioId),
      },
      include: { mascota: true, servicio: true },
    });
    res.status(201).json(turno);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear turno" });
  }
});

router.patch("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const turno = await prisma.turno.findUnique({ where: { id } });
    if (!turno) {
      return res.status(404).json({ error: "Turno no encontrado" });
    }

    const esAdmin = req.usuario!.rol === "ADMIN";
    const esDueno = turno.usuarioId === req.usuario!.id;

    if (!esAdmin && !esDueno) {
      return res.status(403).json({ error: "Sin permisos para modificar este turno" });
    }

    const { estado, notasVet } = req.body as {
      estado?: "PENDIENTE" | "CONFIRMADO" | "COMPLETADO" | "CANCELADO";
      notasVet?: string | null;
    };

    const dataToUpdate: {
      estado?: "PENDIENTE" | "CONFIRMADO" | "COMPLETADO" | "CANCELADO";
      notasVet?: string | null;
    } = {};

    if (esAdmin) {
      if (estado) dataToUpdate.estado = estado;
      if (notasVet !== undefined) dataToUpdate.notasVet = notasVet;
    } else {
      if (estado === "CANCELADO") {
        dataToUpdate.estado = "CANCELADO";
      } else {
        return res.status(403).json({ error: "Solo podés cancelar tu turno" });
      }
    }

    const actualizado = await prisma.turno.update({
      where: { id },
      data: dataToUpdate,
      include: { mascota: true, servicio: true },
    });
    res.json(actualizado);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar turno" });
  }
});

export default router;