import Section from "./section.model.js";
import ApiError from "../../utils/ApiError.js";

export const getPublicSectionsService = async () => {
  return Section.find({ isActive: true }).sort({ order: 1, createdAt: 1 });
};

export const getAdminSectionsService = async () => {
  return Section.find().sort({ order: 1, createdAt: 1 });
};

export const getSectionByIdService = async (sectionId) => {
  const section = await Section.findById(sectionId);

  if (!section) {
    throw new ApiError(404, "Section not found");
  }

  return section;
};

export const createSectionService = async (payload) => {
  const existingSection = await Section.findOne({
    sectionKey: payload.sectionKey,
  });

  if (existingSection) {
    throw new ApiError(409, "Section already exists");
  }

  return Section.create(payload);
};

export const updateSectionService = async (sectionId, payload) => {
  const section = await Section.findByIdAndUpdate(sectionId, payload, {
    new: true,
    runValidators: true,
  });

  if (!section) {
    throw new ApiError(404, "Section not found");
  }

  return section;
};

export const deleteSectionService = async (sectionId) => {
  const section = await Section.findById(sectionId);

  if (!section) {
    throw new ApiError(404, "Section not found");
  }

  await section.deleteOne();

  return section;
};