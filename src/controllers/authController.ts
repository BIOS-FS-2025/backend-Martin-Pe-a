import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { validationResult } from "express-validator";
import { Request, Response } from "express";
import User from "../models/User";
import { CONFIG } from "../config";

const genToken = (id: string) =>
  jwt.sign({ id }, CONFIG.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, email, password } = req.body as {
    name: string; email: string; password: string;
  };

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: "El email ya está registrado" });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });

  return res.status(201).json({
    message: "Usuario registrado correctamente",
    user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt }
  });
};

export const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body as { email: string; password: string };

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: "Credenciales inválidas" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

  const token = genToken(user.id);

  return res.json({
    message: "Login exitoso",
    token,
    user: { id: user.id, name: user.name, email: user.email }
  });
};

export const profile = async (req: Request, res: Response) => {
  const user = await User.findById((req as any).userId).select("-password");
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  res.json({ user });
};
