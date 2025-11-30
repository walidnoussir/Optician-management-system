import express from "express";
import * as clientController from "../controllers/clientController.js";
import {
  validateClient,
  createClientSchema,
  updateClientSchema,
} from "../validation/clientValidation.js";

const router = express.Router();

router.get("/", clientController.getAllClients);
router.get("/:id", clientController.getClientById);
router.post(
  "/",
  validateClient(createClientSchema),
  clientController.createClient
);
router.put(
  "/:id",
  validateClient(updateClientSchema),
  clientController.updateClient
);
router.delete("/:id", clientController.deleteClient);

export default router;
