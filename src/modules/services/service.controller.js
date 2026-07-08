import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  createServiceService,
  deleteServiceService,
  getAdminServicesService,
  getPublicServicesService,
  getServiceByIdService,
  updateServiceService,
} from "./service.service.js";

export const getPublicServices = asyncHandler(async (req, res) => {
  const services = await getPublicServicesService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Services fetched successfully", { services }));
});

export const getAdminServices = asyncHandler(async (req, res) => {
  const services = await getAdminServicesService();

  return res
    .status(200)
    .json(new ApiResponse(200, "Services fetched successfully", { services }));
});

export const getAdminServiceById = asyncHandler(async (req, res) => {
  const service = await getServiceByIdService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Service fetched successfully", { service }));
});

export const createService = asyncHandler(async (req, res) => {
  const service = await createServiceService(req.body);

  return res
    .status(201)
    .json(new ApiResponse(201, "Service created successfully", { service }));
});

export const updateService = asyncHandler(async (req, res) => {
  const service = await updateServiceService(req.params.id, req.body);

  return res
    .status(200)
    .json(new ApiResponse(200, "Service updated successfully", { service }));
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await deleteServiceService(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Service deleted successfully", { service }));
});