import express from "express";
import * as prescriptionController from "../controllers/prescriptionController.js";
import {
  validatePrescription,
  createPrescriptionSchema,
  updatePrescriptionSchema,
} from "../validation/prescriptionValidation.js";

const router = express.Router();

router.get("/", prescriptionController.getAllPrescriptions);
router.get("/:id", prescriptionController.getPrescriptionById);
router.post(
  "/",
  validatePrescription(createPrescriptionSchema),
  prescriptionController.createPrescription
);
router.put(
  "/:id",
  validatePrescription(updatePrescriptionSchema),
  prescriptionController.updatePrescription
);
router.delete("/:id", prescriptionController.deletePrescription);

export default router;
