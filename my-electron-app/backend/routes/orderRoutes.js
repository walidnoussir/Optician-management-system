import express from "express";
import * as orderController from "../controllers/orderController.js";
import {
  validateOrder,
  createOrderSchema,
  updateOrderSchema,
} from "../validation/orderValidation.js";

const router = express.Router();

router.get("/", orderController.getAllOrders);
router.get("/:id", orderController.getOrderById);
router.post("/", validateOrder(createOrderSchema), orderController.createOrder);
router.put(
  "/:id",
  validateOrder(updateOrderSchema),
  orderController.updateOrder
);
router.delete("/:id", orderController.deleteOrder);

export default router;
