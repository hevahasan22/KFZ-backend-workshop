import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  getOrCreateSettingService,
  updateSettingService,
} from "./setting.service.js";

export const getPublicSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettingService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Settings fetched successfully", { settings }));
});

export const getAdminSettings = asyncHandler(async (req, res) => {
  const settings = await getOrCreateSettingService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Settings fetched successfully", { settings }));
});

export const updateAdminSettings = asyncHandler(async (req, res) => {
  const settings = await updateSettingService(req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Settings updated successfully", { settings }));
});