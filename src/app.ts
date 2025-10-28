import express, { Request, Response } from "express";
import morgan from "morgan";
import cors from "cors";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";   

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "API Joyería - Sistema de gestión" });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);             

export default app;
