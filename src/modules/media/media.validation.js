import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

const categories = [
  "hero",
  "how_it_works",
  "services",
  "workshop",
  "equipment",
  "cta",
  "location",
  "logo",
];

const displaySections = [
  "hero",
  "how_it_works",
  "services",
  "equipment",
  "cta",
  "location",
  "logo",
];

export const uploadMediaSchema = Joi.object({
  title: Joi.alternatives().try(localizedStringSchema, Joi.string()).optional(),

  alt: Joi.alternatives().try(localizedStringSchema, Joi.string()).optional(),

  category: Joi.string()
    .valid(...categories)
    .default("hero"),

  displaySection: Joi.string()
    .trim()
    .valid(...displaySections)
    .default("hero"),

  order: Joi.number().integer().min(0).default(0),

  isActive: Joi.boolean().default(true),
});

export const updateMediaSchema = Joi.object({
  title: localizedStringSchema,

  alt: localizedStringSchema,

  category: Joi.string().valid(...categories),

  displaySection: Joi.string()
    .trim()
    .valid(...displaySections),

  order: Joi.number().integer().min(0),

  isActive: Joi.boolean(),
}).min(1);