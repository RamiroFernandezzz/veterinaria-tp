import { Router, Request, Response } from "express";
import prisma from "../prisma.js";
import { verificarToken, soloAdmin } from "../middleware/auth.js";

const router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const servicios = await prisma.servicio.findMany({ orderBy: { id: "asc" } });
    res.json(servicios);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener servicios" });
  }
});

router.post("/", verificarToken, soloAdmin, async (req: Request, res: Response) => {
  try {
    const { nombre, descripcion, precio, duracionMin } = req.body as {
      nombre?: string;
      descripcion?: string;
      precio?: number | string;
      duracionMin?: number | string;
    };

    if (!nombre || precio === undefined) {
      return res.status(400).json({ error: "Nombre y precio son obligatorios" });
    }

    const servicio = await prisma.servicio.create({
      data: {
        nombre,
        descripcion: descripcion || null,
        precio: Number(precio),
        duracionMin: duracionMin ? Number(duracionMin) : 30,
      },
    });
    res.status(201).json(servicio);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear servicio" });
  }
});

router.put("/:id", verificarToken, soloAdmin, async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { nombre, descripcion, precio, duracionMin } = req.body as {
      nombre: string;
      descripcion?: string | null;
      precio: number | string;
      duracionMin?: number | string;
    };

    const servicio = await prisma.servicio.update({
      where: { id },
      data: {
        nombre,
        descripcion: descripcion ?? null,
        precio: Number(precio),
        duracionMin: duracionMin ? Number(duracionMin) : 30,
      },
    });
    res.json(servicio);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar servicio" });
  }
});

router.delete("/:id", verificarToken, soloAdmin, async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    await prisma.servicio.delete({ where: { id } });
    res.json({ mensaje: "Servicio eliminado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar servicio" });
  }
});

export default router;