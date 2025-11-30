import express from "express";
import * as productController from "../controllers/productController.js";
import {
  validateProduct,
  createProductSchema,
  updateProductSchema,
} from "../validation/productValidation.js";

const router = express.Router();

router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.post(
  "/",
  validateProduct(createProductSchema),
  productController.createProduct
);
router.put(
  "/:id",
  validateProduct(updateProductSchema),
  productController.updateProduct
);
router.delete("/:id", productController.deleteProduct);

export default router;
