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

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: localizedStringSchema,
      required: true,
      default: {
        de: "",
        en: "",
      },
    },

    description: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    features: {
      type: [localizedStringSchema],
      default: [],
    },

    image: {
      type: String,
      trim: true,
      default: "",
    },

    icon: {
      type: String,
      trim: true,
      default: "",
    },

    order: {
      type: Number,
      default: 0,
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

serviceSchema.index({ order: 1 });
serviceSchema.index({ isActive: 1 });

const Service = mongoose.model("Service", serviceSchema);

export default Service;