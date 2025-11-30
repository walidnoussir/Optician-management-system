import Joi from "joi";

export const createPrescriptionSchema = Joi.object({
  clientId: Joi.string().required(),
  rightEyeSphere: Joi.number().required(),
  rightEyeCylinder: Joi.number().default(0),
  rightEyeAxis: Joi.number().min(0).max(180).default(0),
  leftEyeSphere: Joi.number().required(),
  leftEyeCylinder: Joi.number().default(0),
  leftEyeAxis: Joi.number().min(0).max(180).default(0),
  pupillaryDistance: Joi.number().required(),
  doctorName: Joi.string().required().trim(),
  dateIssued: Joi.date().default(Date.now),
});

export const updatePrescriptionSchema = Joi.object({
  clientId: Joi.string(),
  rightEyeSphere: Joi.number(),
  rightEyeCylinder: Joi.number(),
  rightEyeAxis: Joi.number().min(0).max(180),
  leftEyeSphere: Joi.number(),
  leftEyeCylinder: Joi.number(),
  leftEyeAxis: Joi.number().min(0).max(180),
  pupillaryDistance: Joi.number(),
  doctorName: Joi.string().trim(),
  dateIssued: Joi.date(),
});

export const validatePrescription = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message,
      });
    }
    next();
  };
};
