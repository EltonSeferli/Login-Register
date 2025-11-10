const Joi = require("joi");

// Helper to convert Joi errors to a uniform array: [{ param, msg }]
function formatJoiErrors(error) {
  if (!error || !error.details) return [];
  return error.details.map((d) => ({
    param: d.path.join("."),
    msg: d.message,
  }));
}

function createValidator(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });
    if (error) {
      const errors = formatJoiErrors(error);
      return res.status(400).json({ errors });
    }
    // replace body with validated & cleaned value
    req.body = value;
    next();
  };
}

const registerSchema = Joi.object({
  name: Joi.string().trim().min(1).required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required",
  }),
  email: Joi.string().trim().email().required().messages({
    "string.email": "Valid email is required",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password min 6 chars",
    "any.required": "Password is required",
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().required().messages({
    "string.email": "Valid email is required",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password is required",
    "string.empty": "Password is required",
  }),
});

const registerValidation = createValidator(registerSchema);
const loginValidation = createValidator(loginSchema);

module.exports = { registerValidation, loginValidation };
