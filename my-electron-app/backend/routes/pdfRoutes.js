import express from "express";
import * as pdfController from "../controllers/pdfController.js";

const router = express.Router();

router.get(
  "/client/:clientId/order/:orderId",
  pdfController.generateClientSheet
);
router.get("/client/:clientId", pdfController.generateClientSheet);

export default router;
