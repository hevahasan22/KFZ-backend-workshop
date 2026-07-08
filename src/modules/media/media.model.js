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

const allowedMediaCategories = [
  "hero",
  "how_it_works",
  "services",
  "workshop",
  "equipment",
  "cta",
  "location",
  "logo",
];

const mediaSchema = new mongoose.Schema(
  {
    title: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    alt: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    url: {
      type: String,
      required: [true, "Media URL is required"],
      trim: true,
    },

    publicId: {
      type: String,
      required: [true, "Cloudinary public ID is required"],
      trim: true,
    },

    type: {
      type: String,
      enum: ["image"],
      default: "image",
    },

    category: {
      type: String,
      enum: allowedMediaCategories,
      default: "hero",
    },

    displaySection: {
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

mediaSchema.index({ category: 1 });
mediaSchema.index({ displaySection: 1 });
mediaSchema.index({ order: 1 });
mediaSchema.index({ isActive: 1 });

const Media = mongoose.model("Media", mediaSchema);

export default Media;