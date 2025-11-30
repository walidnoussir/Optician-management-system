import * as prescriptionService from "../services/prescriptionService.js";

export const getAllPrescriptions = async (req, res, next) => {
  try {
    const result = await prescriptionService.getAllPrescriptions(req.query);
    res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getPrescriptionById = async (req, res, next) => {
  try {
    const prescription = await prescriptionService.getPrescriptionById(
      req.params.id
    );
    res.json({
      success: true,
      prescription,
    });
  } catch (error) {
    next(error);
  }
};

export const createPrescription = async (req, res, next) => {
  try {
    const prescription = await prescriptionService.createPrescription(req.body);
    res.status(201).json({
      success: true,
      prescription,
    });
  } catch (error) {
    next(error);
  }
};

export const updatePrescription = async (req, res, next) => {
  try {
    const prescription = await prescriptionService.updatePrescription(
      req.params.id,
      req.body
    );
    res.json({
      success: true,
      prescription,
    });
  } catch (error) {
    next(error);
  }
};

export const deletePrescription = async (req, res, next) => {
  try {
    await prescriptionService.deletePrescription(req.params.id);
    res.json({
      success: true,
      message: "Prescription deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
