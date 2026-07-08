import Pricing from "./pricing.model.js";
import Service from "../services/service.model.js";
import ApiError from "../../utils/ApiError.js";

const ensureServiceExists = async (serviceId) => {
  if (!serviceId) return;

  const service = await Service.findById(serviceId);

  if (!service) {
    throw new ApiError(404, "Related service not found");
  }
};

export const getPublicPricingService = async () => {
  return Pricing.find({ isActive: true })
    .populate("serviceId", "title")
    .sort({ order: 1, createdAt: 1 });
};

export const getAdminPricingService = async () => {
  return Pricing.find()
    .populate("serviceId", "title")
    .sort({ order: 1, createdAt: 1 });
};

export const getPricingByIdService = async (pricingId) => {
  const pricing = await Pricing.findById(pricingId).populate(
    "serviceId",
    "title",
  );

  if (!pricing) {
    throw new ApiError(404, "Pricing item not found");
  }

  return pricing;
};

export const createPricingService = async (payload) => {
  await ensureServiceExists(payload.serviceId);

  return Pricing.create(payload);
};

export const updatePricingService = async (pricingId, payload) => {
  if (Object.prototype.hasOwnProperty.call(payload, "serviceId")) {
    await ensureServiceExists(payload.serviceId);
  }

  const pricing = await Pricing.findByIdAndUpdate(pricingId, payload, {
    new: true,
    runValidators: true,
  }).populate("serviceId", "title");

  if (!pricing) {
    throw new ApiError(404, "Pricing item not found");
  }

  return pricing;
};

export const deletePricingService = async (pricingId) => {
  const pricing = await Pricing.findById(pricingId);

  if (!pricing) {
    throw new ApiError(404, "Pricing item not found");
  }

  await pricing.deleteOne();

  return pricing;
};