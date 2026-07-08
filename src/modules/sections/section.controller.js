import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  createSectionService,
  deleteSectionService,
  getAdminSectionsService,
  getPublicSectionsService,
  getSectionByIdService,
  updateSectionService,
} from "./section.service.js";

export const getPublicSections = asyncHandler(async (req, res) => {
  const sections = await getPublicSectionsService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Sections fetched successfully", { sections }));
});

export const getAdminSections = asyncHandler(async (req, res) => {
  const sections = await getAdminSectionsService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Sections fetched successfully", { sections }));
});

export const getAdminSectionById = asyncHandler(async (req, res) => {
  const section = await getSectionByIdService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Section fetched successfully", { section }));
});

export const createSection = asyncHandler(async (req, res) => {
  const section = await createSectionService(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, "Section created successfully", { section }));
});

export const updateSection = asyncHandler(async (req, res) => {
  const section = await updateSectionService(req.params.id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Section updated successfully", { section }));
});

export const deleteSection = asyncHandler(async (req, res) => {
  const section = await deleteSectionService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Section deleted successfully", { section }));
});