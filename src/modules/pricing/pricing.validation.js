import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

const objectIdSchema = Joi.string().hex().length(24);

export const createPricingSchema = Joi.object({
  serviceId: objectIdSchema.allow(null),

  title: localizedStringSchema.required(),

  description: localizedStringSchema,

  pricePrefix: Joi.string().trim().allow("").default("ab"),

  price: Joi.number().min(0).allow(null).default(null),

  currency: Joi.string().trim().uppercase().max(10).default("EUR"),

  unit: localizedStringSchema,

  note: localizedStringSchema,

  priceType: Joi.string()
    .valid("fixed", "from", "on_request", "custom")
    .default("from"),

  customPriceText: localizedStringSchema,

  isOffer: Joi.boolean().default(false),

  order: Joi.number().integer().min(0).default(0),

  isActive: Joi.boolean().default(true),
});

export const updatePricingSchema = Joi.object({
  serviceId: objectIdSchema.allow(null),

  title: localizedStringSchema,

  description: localizedStringSchema,

  pricePrefix: Joi.string().trim().allow(""),

  price: Joi.number().min(0).allow(null),

  currency: Joi.string().trim().uppercase().max(10),

  unit: localizedStringSchema,

  note: localizedStringSchema,

  priceType: Joi.string().valid("fixed", "from", "on_request", "custom"),

  customPriceText: localizedStringSchema,

  isOffer: Joi.boolean(),

  order: Joi.number().integer().min(0),

  isActive: Joi.boolean(),
}).min(1);