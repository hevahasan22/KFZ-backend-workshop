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

const pricingSchema = new mongoose.Schema(
  {
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      default: null,
    },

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

    pricePrefix: {
      type: String,
      trim: true,
      default: "ab",
    },

    price: {
      type: Number,
      default: null,
      min: [0, "Price cannot be negative"],
    },

    currency: {
      type: String,
      trim: true,
      uppercase: true,
      default: "EUR",
    },

    unit: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    note: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    priceType: {
      type: String,
      enum: ["fixed", "from", "on_request", "custom"],
      default: "from",
    },

    customPriceText: {
      type: localizedStringSchema,
      default: {
        de: "",
        en: "",
      },
    },

    isOffer: {
      type: Boolean,
      default: false,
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

pricingSchema.index({ order: 1 });
pricingSchema.index({ isActive: 1 });
pricingSchema.index({ serviceId: 1 });

const Pricing = mongoose.model("Pricing", pricingSchema);

export default Pricing;