import { Readable } from "stream";
import cloudinary from "../../config/cloudinary.js";
import env from "../../config/env.js";
import ApiError from "../../utils/ApiError.js";
import Media from "./media.model.js";

const validateCloudinaryConfig = () => {
  if (
    !env.cloudinaryCloudName ||
    !env.cloudinaryApiKey ||
    !env.cloudinaryApiSecret
  ) {
    throw new ApiError(
      500,
      "Cloudinary configuration is missing. Please check your .env file",
    );
  }
};

const uploadBufferToCloudinary = (buffer, folder = "nh-kfz-service") => {
  validateCloudinaryConfig();

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
        transformation: [
          {
            quality: "auto",
            fetch_format: "auto",
          },
        ],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

const parseJsonField = (field, fallback) => {
  if (!field) return fallback;

  if (typeof field === "object") return field;

  try {
    return JSON.parse(field);
  } catch {
    return fallback;
  }
};

export const uploadMediaService = async (file, payload) => {
  if (!file) {
    throw new ApiError(400, "Image file is required");
  }

  const title = parseJsonField(payload.title, { de: "", en: "" });
  const alt = parseJsonField(payload.alt, { de: "", en: "" });

  const result = await uploadBufferToCloudinary(file.buffer);

  const media = await Media.create({
    title,
    alt,
    url: result.secure_url,
    publicId: result.public_id,
    type: "image",
    category: payload.category,
    displaySection: payload.displaySection,
    order: Number(payload.order) || 0,
    isActive:
      payload.isActive === true ||
      payload.isActive === "true" ||
      payload.isActive === 1 ||
      payload.isActive === "1",
  });

  return media;
};

export const getPublicMediaService = async (query = {}) => {
  const filter = {
    isActive: true,
  };

  if (query.category) {
    filter.category = query.category;
  }

  if (query.displaySection) {
    filter.displaySection = query.displaySection;
  }

  return Media.find(filter).sort({ order: 1, createdAt: 1 });
};

export const getAdminMediaService = async (query = {}) => {
  const filter = {};

  if (query.category) {
    filter.category = query.category;
  }

  if (query.displaySection) {
    filter.displaySection = query.displaySection;
  }

  return Media.find(filter).sort({ order: 1, createdAt: 1 });
};

export const getMediaByIdService = async (mediaId) => {
  const media = await Media.findById(mediaId);

  if (!media) {
    throw new ApiError(404, "Media not found");
  }

  return media;
};

export const updateMediaService = async (mediaId, payload) => {
  const media = await Media.findByIdAndUpdate(mediaId, payload, {
    new: true,
    runValidators: true,
  });

  if (!media) {
    throw new ApiError(404, "Media not found");
  }

  return media;
};

export const deleteMediaService = async (mediaId) => {
  const media = await Media.findById(mediaId);

  if (!media) {
    throw new ApiError(404, "Media not found");
  }

  validateCloudinaryConfig();

  await cloudinary.uploader.destroy(media.publicId);

  await media.deleteOne();

  return media;
};