import Service from "./service.model.js";
import ApiError from "../../utils/ApiError.js";

export const getPublicServicesService = async () => {
  return Service.find({ isActive: true }).sort({ order: 1, createdAt: 1 });
};

export const getAdminServicesService = async () => {
  return Service.find().sort({ order: 1, createdAt: 1 });
};

export const getServiceByIdService = async (serviceId) => {
  const service = await Service.findById(serviceId);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  return service;
};

export const createServiceService = async (payload) => {
  return Service.create(payload);
};

export const updateServiceService = async (serviceId, payload) => {
  const service = await Service.findByIdAndUpdate(serviceId, payload, {
    new: true,
    runValidators: true,
  });

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  return service;
};

export const deleteServiceService = async (serviceId) => {
  const service = await Service.findById(serviceId);

  if (!service) {
    throw new ApiError(404, "Service not found");
  }

  await service.deleteOne();

  return service;
};