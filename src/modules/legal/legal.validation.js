import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

export const upsertLegalSchema = Joi.object({
  title: localizedStringSchema,

  content: localizedStringSchema,

  isActive: Joi.boolean(),
}).min(1);