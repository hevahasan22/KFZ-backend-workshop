import Legal from "./legal.model.js";
import ApiError from "../../utils/ApiError.js";

const allowedLegalTypes = ["impressum", "datenschutz"];

const ensureValidLegalType = (type) => {
  if (!allowedLegalTypes.includes(type)) {
    throw new ApiError(400, "Invalid legal page type");
  }
};

export const getPublicLegalService = async (type) => {
  ensureValidLegalType(type);

  const legal = await Legal.findOne({
    type,
    isActive: true,
  });

  if (!legal) {
    throw new ApiError(404, "Legal page not found");
  }

  return legal;
};

export const getAdminLegalPagesService = async () => {
  return Legal.find().sort({ type: 1 });
};

export const getAdminLegalByTypeService = async (type) => {
  ensureValidLegalType(type);

  let legal = await Legal.findOne({ type });

  if (!legal) {
    legal = await Legal.create({
      type,
      title: {
        de: type === "impressum" ? "Impressum" : "Datenschutzerklärung",
        en: type === "impressum" ? "Legal Notice" : "Privacy Policy",
      },
      content: {
        de: "",
        en: "",
      },
      isActive: true,
    });
  }

  return legal;
};

export const upsertLegalService = async (type, payload) => {
  ensureValidLegalType(type);

  const legal = await Legal.findOneAndUpdate(
    { type },
    {
      $set: {
        ...payload,
        type,
      },
    },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  return legal;
};