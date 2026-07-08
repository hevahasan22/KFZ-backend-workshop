import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  getAdminLegalByTypeService,
  getAdminLegalPagesService,
  getPublicLegalService,
  upsertLegalService,
} from "./legal.service.js";

export const getPublicLegal = asyncHandler(async (req, res) => {
  const legal = await getPublicLegalService(req.params.type);

  return res
    .status(200)
    .json(new ApiResponse(200, "Legal page fetched successfully", { legal }));
});

export const getAdminLegalPages = asyncHandler(async (req, res) => {
  const legalPages = await getAdminLegalPagesService();

  return res.status(200).json(
    new ApiResponse(200, "Legal pages fetched successfully", {
      legalPages,
    }),
  );
});

export const getAdminLegalByType = asyncHandler(async (req, res) => {
  const legal = await getAdminLegalByTypeService(req.params.type);

  return res
    .status(200)
    .json(new ApiResponse(200, "Legal page fetched successfully", { legal }));
});

export const upsertLegal = asyncHandler(async (req, res) => {
  const legal = await upsertLegalService(req.params.type, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Legal page saved successfully", { legal }));
});