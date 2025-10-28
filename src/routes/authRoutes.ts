import { Router } from "express";
import { register, login, profile } from "../controllers/authController";
import { registerValidator, loginValidator } from "../middlewares/validators";
import { protect } from "../middlewares/auth";

const router = Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/profile", protect, profile);

export default router;
