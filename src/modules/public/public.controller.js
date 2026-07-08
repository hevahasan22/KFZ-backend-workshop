import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

import { getOrCreateSettingService } from "../settings/setting.service.js";
import { getPublicSectionsService } from "../sections/section.service.js";
import { getPublicServicesService } from "../services/service.service.js";
import { getPublicPricingService } from "../pricing/pricing.service.js";
import { getPublicMediaService } from "../media/media.service.js";

export const getPublicHome = asyncHandler(async (req, res) => {
  const [settings, sections, services, pricing, media] = await Promise.all([
    getOrCreateSettingService(),
    getPublicSectionsService(),
    getPublicServicesService(),
    getPublicPricingService(),
    getPublicMediaService(),
  ]);

  return res.status(200).json(
    new ApiResponse(200, "Home data fetched successfully", {
      settings,
      sections,
      services,
      pricing,
      media,
    }),
  );
});