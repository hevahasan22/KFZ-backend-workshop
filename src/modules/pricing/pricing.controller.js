import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  createPricingService,
  deletePricingService,
  getAdminPricingService,
  getPricingByIdService,
  getPublicPricingService,
  updatePricingService,
} from "./pricing.service.js";

export const getPublicPricing = asyncHandler(async (req, res) => {
  const pricing = await getPublicPricingService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Pricing fetched successfully", { pricing }));
});

export const getAdminPricing = asyncHandler(async (req, res) => {
  const pricing = await getAdminPricingService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Pricing fetched successfully", { pricing }));
});

export const getAdminPricingById = asyncHandler(async (req, res) => {
  const pricing = await getPricingByIdService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Pricing item fetched successfully", { pricing }));
});

export const createPricing = asyncHandler(async (req, res) => {
  const pricing = await createPricingService(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, "Pricing item created successfully", { pricing }));
});

export const updatePricing = asyncHandler(async (req, res) => {
  const pricing = await updatePricingService(req.params.id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Pricing item updated successfully", { pricing }));
});

export const deletePricing = asyncHandler(async (req, res) => {
  const pricing = await deletePricingService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Pricing item deleted successfully", { pricing }));
});