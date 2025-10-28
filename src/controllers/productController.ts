import { Request, Response } from "express";
import { validationResult } from "express-validator";
import Product from "../models/Product";

export const createProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const product = await Product.create(req.body);
  return res.status(201).json({ message: "Producto creado", product });
};

export const getProducts = async (_req: Request, res: Response) => {
  const products = await Product.find().sort({ createdAt: -1 });
  return res.json({ products });
};

export const getProductById = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Producto no encontrado" });
  return res.json({ product });
};

export const updateProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: "Producto no encontrado" });
  return res.json({ message: "Producto actualizado", product });
};

export const deleteProduct = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Producto no encontrado" });
  return res.json({ message: "Producto eliminado" });
};
