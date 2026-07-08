import Joi from "joi";

const localizedStringSchema = Joi.object({
  de: Joi.string().trim().allow("").default(""),
  en: Joi.string().trim().allow("").default(""),
});

export const updateSettingSchema = Joi.object({
  siteName: Joi.string().trim().min(2).max(100),

  logo: Joi.string().trim().allow(""),

  phone: Joi.string().trim().allow(""),

  whatsapp: Joi.string().trim().allow(""),

  email: Joi.string().trim().lowercase().email().allow(""),

  address: localizedStringSchema,

  eTerminUrl: Joi.string().trim().uri().allow(""),

  googleMapsUrl: Joi.string().trim().uri().allow(""),

  googleMapsEmbedUrl: Joi.string().trim().uri().allow(""),

  cookiebotId: Joi.string().trim().allow(""),

  defaultLanguage: Joi.string().valid("de", "en"),

  supportedLanguages: Joi.array()
    .items(Joi.string().valid("de", "en"))
    .min(1)
    .default(["de", "en"]),
});