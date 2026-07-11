import Joi from "joi";

export const registerSchema = Joi.object({
  fullName: Joi.string()
    .trim()
    .pattern(/^[^<>]*$/)
    .min(2)
    .max(80)
    .required()
    .messages({
      "string.empty": "Full name is required",
      "string.pattern.base": "Full name must not contain HTML characters",
      "string.min": "Full name must be at least 2 characters",
      "string.max": "Full name must not exceed 80 characters",
      "any.required": "Full name is required",
    }),

  email: Joi.string().trim().lowercase().email().max(120).required().messages({
    "string.empty": "Email is required",
    "string.email": "Please enter a valid email address",
    "string.max": "Email must not exceed 120 characters",
    "any.required": "Email is required",
  }),

  password: Joi.string().min(8).max(72).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 8 characters",
    "string.max": "Password must not exceed 72 characters",
    "any.required": "Password is required",
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().max(120).required().messages({
    "string.empty": "Email is required",
    "string.email": "Please enter a valid email address",
    "any.required": "Email is required",
  }),

  password: Joi.string().required().messages({
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});