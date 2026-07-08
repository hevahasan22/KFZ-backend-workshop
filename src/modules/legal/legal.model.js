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

const legalSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, "Legal page type is required"],
      enum: ["impressum", "datenschutz"],
      unique: true,
    },

    title: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    content: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

legalSchema.index({ type: 1 }, { unique: true });

const Legal = mongoose.model("Legal", legalSchema);

export default Legal;