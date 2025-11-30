import Joi from "joi";

export const createProductSchema = Joi.object({
  name: Joi.string().required().trim(),
  type: Joi.string()
    .valid("Frame", "Lens", "SunGlasses", "Accessories")
    .required(),
  brand: Joi.string().required().trim(),
  price: Joi.number().min(0).required(),
  quantity: Joi.number().integer().min(0).default(0),
  description: Joi.string().trim().allow(""),
});

export const updateProductSchema = Joi.object({
  name: Joi.string().trim(),
  type: Joi.string().valid("Frame", "Lens", "SunGlasses", "Accessories"),
  brand: Joi.string().trim(),
  price: Joi.number().min(0),
  quantity: Joi.number().integer().min(0),
  description: Joi.string().trim().allow(""),
});

export const validateProduct = (schema) => {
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
