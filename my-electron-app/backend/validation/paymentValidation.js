import Joi from "joi";

export const createPaymentSchema = Joi.object({
  orderId: Joi.string().required(),
  amount: Joi.number().min(0).required(),
  method: Joi.string().valid("cash", "card", "transfer").required(),
  datePaid: Joi.date().default(Date.now),
});

export const updatePaymentSchema = Joi.object({
  orderId: Joi.string(),
  amount: Joi.number().min(0),
  method: Joi.string().valid("cash", "card", "transfer"),
  datePaid: Joi.date(),
});

export const validatePayment = (schema) => {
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
