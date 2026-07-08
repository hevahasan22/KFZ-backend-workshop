import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

export const createServiceSchema = Joi.object({
  title: localizedStringSchema.required(),

  description: localizedStringSchema,

  features: Joi.array().items(localizedStringSchema).default([]),

  image: Joi.string().trim().allow(""),

  icon: Joi.string().trim().allow(""),

  order: Joi.number().integer().min(0).default(0),

  isActive: Joi.boolean().default(true),
});

export const updateServiceSchema = Joi.object({
  title: localizedStringSchema,

  description: localizedStringSchema,

  features: Joi.array().items(localizedStringSchema),

  image: Joi.string().trim().allow(""),

  icon: Joi.string().trim().allow(""),

  order: Joi.number().integer().min(0),

  isActive: Joi.boolean(),
}).min(1);