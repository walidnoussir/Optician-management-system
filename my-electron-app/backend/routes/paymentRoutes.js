import express from "express";
import * as paymentController from "../controllers/paymentController.js";
import {
  validatePayment,
  createPaymentSchema,
  updatePaymentSchema,
} from "../validation/paymentValidation.js";

const router = express.Router();

router.get("/", paymentController.getAllPayments);
router.get("/:id", paymentController.getPaymentById);
router.post(
  "/",
  validatePayment(createPaymentSchema),
  paymentController.createPayment
);
router.put(
  "/:id",
  validatePayment(updatePaymentSchema),
  paymentController.updatePayment
);
router.delete("/:id", paymentController.deletePayment);

export default router;
