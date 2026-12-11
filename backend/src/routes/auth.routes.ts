import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma.js";
import { verificarToken } from "../middleware/auth.js";

const router = Router();

function firmarToken(payload: { id: number; rol: "CLIENTE" | "ADMIN"; nombre: string }) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET no configurado");
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

router.post("/registro", async (req: Request, res: Response) => {
  try {
    const { nombre, email, password, telefono } = req.body as {
      nombre?: string;
      email?: string;
      password?: string;
      telefono?: string;
    };

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: "Nombre, email y contraseña obligatorios" });
    }

    const existe = await prisma.usuario.findUnique({ where: { email } });
    if (existe) {
      return res.status(409).json({ error: "El email ya está registrado" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const usuario = await prisma.usuario.create({
      data: {
        nombre,
        email,
        password: passwordHash,
        telefono: telefono || null,
        rol: "CLIENTE",
      },
      select: { id: true, nombre: true, email: true, telefono: true, rol: true },
    });

    const token = firmarToken({
      id: usuario.id,
      rol: usuario.rol,
      nombre: usuario.nombre,
    });

    res.status(201).json({ usuario, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al registrar usuario" });
  }
});

router.post("/login", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña obligatorios" });
    }

    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const valida = await bcrypt.compare(password, usuario.password);
    if (!valida) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }

    const token = firmarToken({
      id: usuario.id,
      rol: usuario.rol,
      nombre: usuario.nombre,
    });

    res.json({
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        telefono: usuario.telefono,
        rol: usuario.rol,
      },
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
});

router.get("/perfil", verificarToken, async (req: Request, res: Response) => {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.usuario!.id },
      select: { id: true, nombre: true, email: true, telefono: true, rol: true },
    });
    res.json(usuario);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener perfil" });
  }
});

export default router;