import Joi from "joi";

export const createClientSchema = Joi.object({
  fullName: Joi.string().required().trim(),
  phone: Joi.string().required().trim(),
  email: Joi.string().email().optional().allow(""),
  address: Joi.string().required().trim(),
  age: Joi.number().integer().min(0).required(),
  gender: Joi.string().valid("Male", "Female", "Other").required(),
  eyePrescription: Joi.string().optional(),
});

export const updateClientSchema = Joi.object({
  fullName: Joi.string().trim(),
  phone: Joi.string().trim(),
  email: Joi.string().email().allow(""),
  address: Joi.string().trim(),
  age: Joi.number().integer().min(0),
  gender: Joi.string().valid("Male", "Female", "Other"),
  eyePrescription: Joi.string(),
});

export const validateClient = (schema) => {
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
