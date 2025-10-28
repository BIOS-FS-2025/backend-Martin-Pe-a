import jwt from "jsonwebtoken";
import { CONFIG } from "../config";
import User from "../models/User";
import { Request, Response, NextFunction } from "express";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No autorizado: token ausente" });
  }

  const token = auth.split(" ")[1];

  try {
    const decoded = jwt.verify(token, CONFIG.JWT_SECRET) as { id: string };
    const user = await User.findById(decoded.id).select("-password");
    if (!user) return res.status(401).json({ message: "Usuario no encontrado" });

    // si aún no definiste tipos para req.user:
    (req as any).user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
};
