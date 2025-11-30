import Joi from "joi";

export const createOrderSchema = Joi.object({
  clientId: Joi.string().required(),
  products: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1)
    .required(),
  prescriptionId: Joi.string().optional().allow(""),
  paymentStatus: Joi.string()
    .valid("paid", "unpaid", "pending")
    .default("pending"),
});

export const updateOrderSchema = Joi.object({
  clientId: Joi.string(),
  products: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().required(),
        quantity: Joi.number().integer().min(1).required(),
      })
    )
    .min(1),
  prescriptionId: Joi.string().allow(""),
  paymentStatus: Joi.string().valid("paid", "unpaid", "pending"),
});

export const validateOrder = (schema) => {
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
