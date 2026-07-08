import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

const sectionKeys = [
  "hero",
  "problem",
  "how_it_works",
  "services_intro",
  "why_us",
  "equipment",
  "pricing_intro",
  "cta",
  "location",
  "footer",
];

export const createSectionSchema = Joi.object({
  sectionKey: Joi.string()
    .valid(...sectionKeys)
    .required(),

  title: localizedStringSchema,

  subtitle: localizedStringSchema,

  description: localizedStringSchema,

  buttonText: localizedStringSchema,

  buttonUrl: Joi.string().trim().allow(""),

  secondaryButtonText: localizedStringSchema,

  secondaryButtonUrl: Joi.string().trim().allow(""),

  image: Joi.string().trim().allow(""),

  images: Joi.array().items(Joi.string().trim().allow("")).default([]),

  order: Joi.number().integer().min(0).default(0),

  isActive: Joi.boolean().default(true),
});

export const updateSectionSchema = Joi.object({
  sectionKey: Joi.string().valid(...sectionKeys),

  title: localizedStringSchema,

  subtitle: localizedStringSchema,

  description: localizedStringSchema,

  buttonText: localizedStringSchema,

  buttonUrl: Joi.string().trim().allow(""),

  secondaryButtonText: localizedStringSchema,

  secondaryButtonUrl: Joi.string().trim().allow(""),

  image: Joi.string().trim().allow(""),

  images: Joi.array().items(Joi.string().trim().allow("")),

  order: Joi.number().integer().min(0),

  isActive: Joi.boolean(),
}).min(1);