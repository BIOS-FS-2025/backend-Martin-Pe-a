import dotenv from "dotenv";
dotenv.config();

export const CONFIG = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 4000),
  MONGO_URI: process.env.MONGO_URI ?? "mongodb://localhost:27017/joyeria_api",
  JWT_SECRET: process.env.JWT_SECRET ?? "dev_secret",
  
  // Email Configuration
  EMAIL_HOST: process.env.EMAIL_HOST ?? "smtp.gmail.com",
  EMAIL_PORT: Number(process.env.EMAIL_PORT ?? 587),
  EMAIL_USER: process.env.EMAIL_USER ?? "",
  EMAIL_PASSWORD: process.env.EMAIL_PASSWORD ?? "",
  EMAIL_FROM: process.env.EMAIL_FROM ?? "Tempora Joyería <noreply@tempora.com>",
  
  // Frontend URL 
  FRONTEND_URL: process.env.FRONTEND_URL ?? "http://localhost:3000"
} as const;
