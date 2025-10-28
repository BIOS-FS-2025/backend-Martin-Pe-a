import { body, param } from "express-validator";

export const createProductValidator = [
  body("name").notEmpty(),
  body("price").isFloat({ gt: -1 }),
  body("material").notEmpty(),
  body("stock").isInt({ min: 0 }),
  body("sku").notEmpty()
];

export const updateProductValidator = [
  param("id").isMongoId(),
  body("price").optional().isFloat({ gt: -1 }),
  body("stock").optional().isInt({ min: 0 })
];

export const idParamValidator = [ param("id").isMongoId() ];
