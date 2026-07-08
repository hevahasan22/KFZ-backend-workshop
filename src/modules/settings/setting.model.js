import mongoose from "mongoose";

const localizedStringSchema = new mongoose.Schema(
  {
    de: {
      type: String,
      trim: true,
      default: "",
    },
    en: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { _id: false },
);

const settingSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      trim: true,
      default: "NH KFZ-Service",
    },

    logo: {
      type: String,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "+49 4222 9539293",
    },

    whatsapp: {
      type: String,
      trim: true,
      default: "+49 1590 6822842",
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: "nh@nhkfz.de",
    },

    address: {
      type: localizedStringSchema,
      default: {
        de: "Bergedorfer Str. 43, 27777 Ganderkesee",
        en: "Bergedorfer Str. 43, 27777 Ganderkesee",
      },
    },

    eTerminUrl: {
      type: String,
      trim: true,
      default: "",
    },

    googleMapsUrl: {
      type: String,
      trim: true,
      default: "",
    },

    googleMapsEmbedUrl: {
      type: String,
      trim: true,
      default: "",
    },

    cookiebotId: {
      type: String,
      trim: true,
      default: "",
    },

    defaultLanguage: {
      type: String,
      enum: ["de", "en"],
      default: "de",
    },

    supportedLanguages: {
      type: [String],
      enum: ["de", "en"],
      default: ["de", "en"],
    },
  },
  {
    timestamps: true,
  },
);

const Setting = mongoose.model("Setting", settingSchema);

export default Setting;