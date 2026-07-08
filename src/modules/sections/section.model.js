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

const sectionSchema = new mongoose.Schema(
  {
    sectionKey: {
      type: String,
      required: [true, "Section key is required"],
      trim: true,
      lowercase: true,
      enum: [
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
      ],
    },

    title: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    subtitle: {
      type: localizedStringSchema,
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

    buttonText: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    buttonUrl: {
      type: String,
      trim: true,
      default: "",
    },

    secondaryButtonText: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    secondaryButtonUrl: {
      type: String,
      trim: true,
      default: "",
    },

    image: {
      type: String,
      trim: true,
      default: "",
    },

    images: {
      type: [String],
      default: [],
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

sectionSchema.index({ sectionKey: 1 }, { unique: true });
sectionSchema.index({ order: 1 });

const Section = mongoose.model("Section", sectionSchema);

export default Section;