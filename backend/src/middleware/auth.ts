import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface JwtPayloadUsuario {
  id: number;
  rol: "CLIENTE" | "ADMIN";
  nombre: string;
}

declare global {
  namespace Express {
    interface Request {
      usuario?: JwtPayloadUsuario;
    }
  }
}

export function verificarToken(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token no proporcionado" });
  }

  const token = header.split(" ")[1];
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res.status(500).json({ error: "JWT_SECRET no configurado" });
    }
    const payload = jwt.verify(token, secret) as JwtPayloadUsuario;
    req.usuario = payload;
    next();
  } catch {
    return res.status(401).json({ error: "Token inválido o expirado" });
  }
}

export function soloAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.usuario?.rol !== "ADMIN") {
    return res.status(403).json({ error: "Acceso restringido a administradores" });
  }
  next();
}