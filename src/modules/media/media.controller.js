import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  deleteMediaService,
  getAdminMediaService,
  getMediaByIdService,
  getPublicMediaService,
  updateMediaService,
  uploadMediaService,
} from "./media.service.js";

export const uploadMedia = asyncHandler(async (req, res) => {
  const media = await uploadMediaService(req.file, req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, "Image uploaded successfully", { media }));
});

export const getPublicMedia = asyncHandler(async (req, res) => {
  const media = await getPublicMediaService(req.query);

  return res
    .status(200)
    .json(new ApiResponse(200, "Media fetched successfully", { media }));
});

export const getAdminMedia = asyncHandler(async (req, res) => {
  const media = await getAdminMediaService(req.query);

  return res
    .status(200)
    .json(new ApiResponse(200, "Media fetched successfully", { media }));
});

export const getAdminMediaById = asyncHandler(async (req, res) => {
  const media = await getMediaByIdService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Media item fetched successfully", { media }));
});

export const updateMedia = asyncHandler(async (req, res) => {
  const media = await updateMediaService(req.params.id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Media item updated successfully", { media }));
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const media = await deleteMediaService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Media item deleted successfully", { media }));
});