import { Router, Request, Response } from "express";
import prisma from "../prisma.js";
import { verificarToken } from "../middleware/auth.js";

const router = Router();
router.use(verificarToken);

router.get("/", async (req: Request, res: Response) => {
  try {
    const where = req.usuario!.rol === "ADMIN" ? {} : { duenoId: req.usuario!.id };
    const mascotas = await prisma.mascota.findMany({
      where,
      include: { dueno: { select: { id: true, nombre: true, email: true } } },
      orderBy: { creadoEn: "desc" },
    });
    res.json(mascotas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al listar mascotas" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { nombre, especie, raza, edad, peso, observaciones } = req.body as {
      nombre?: string;
      especie?: string;
      raza?: string;
      edad?: number | string;
      peso?: number | string;
      observaciones?: string;
    };

    if (!nombre || !especie) {
      return res.status(400).json({ error: "Nombre y especie son obligatorios" });
    }

    const mascota = await prisma.mascota.create({
      data: {
        nombre,
        especie,
        raza: raza || null,
        edad: edad !== undefined && edad !== "" ? Number(edad) : null,
        peso: peso !== undefined && peso !== "" ? Number(peso) : null,
        observaciones: observaciones || null,
        duenoId: req.usuario!.id,
      },
    });
    res.status(201).json(mascota);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar mascota" });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const mascotaExistente = await prisma.mascota.findUnique({ where: { id } });
    if (!mascotaExistente) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    if (mascotaExistente.duenoId !== req.usuario!.id && req.usuario!.rol !== "ADMIN") {
      return res.status(403).json({ error: "No tenés permiso sobre esta mascota" });
    }

    const { nombre, especie, raza, edad, peso, observaciones } = req.body as {
      nombre: string;
      especie: string;
      raza?: string | null;
      edad?: number | string | null;
      peso?: number | string | null;
      observaciones?: string | null;
    };

    const actualizada = await prisma.mascota.update({
      where: { id },
      data: {
        nombre,
        especie,
        raza: raza ?? null,
        edad: edad !== undefined && edad !== null && edad !== "" ? Number(edad) : null,
        peso: peso !== undefined && peso !== null && peso !== "" ? Number(peso) : null,
        observaciones: observaciones ?? null,
      },
    });
    res.json(actualizada);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar mascota" });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const mascotaExistente = await prisma.mascota.findUnique({ where: { id } });
    if (!mascotaExistente) {
      return res.status(404).json({ error: "Mascota no encontrada" });
    }
    if (mascotaExistente.duenoId !== req.usuario!.id && req.usuario!.rol !== "ADMIN") {
      return res.status(403).json({ error: "No tenés permiso sobre esta mascota" });
    }

    await prisma.mascota.delete({ where: { id } });
    res.json({ mensaje: "Mascota eliminada" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar mascota" });
  }
});

export default router;