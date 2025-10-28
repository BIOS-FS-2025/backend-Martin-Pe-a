import { Router } from "express";
import { protect } from "../middlewares/auth";
import {
  createProduct, getProducts, getProductById, updateProduct, deleteProduct
} from "../controllers/productController";
import {
  createProductValidator, updateProductValidator, idParamValidator
} from "../middlewares/productValidators";

const router = Router();

router.get("/", getProducts);
router.get("/:id", idParamValidator, getProductById);

router.post("/", protect, createProductValidator, createProduct);
router.put("/:id", protect, updateProductValidator, updateProduct);
router.delete("/:id", protect, idParamValidator, deleteProduct);

export default router;
