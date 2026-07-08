import { Router } from "express";
import ApiResponse from "../utils/ApiResponse.js";

import authRoutes from "../modules/auth/auth.routes.js";
import settingRoutes from "../modules/settings/setting.routes.js";
import sectionRoutes from "../modules/sections/section.routes.js";
import serviceRoutes from "../modules/services/service.routes.js";
import pricingRoutes from "../modules/pricing/pricing.routes.js";
import mediaRoutes from "../modules/media/media.routes.js";
import legalRoutes from "../modules/legal/legal.routes.js";
import publicRoutes from "../modules/public/public.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, "NH KFZ-Service API is running", {
      status: "ok",
      project: "NH KFZ-Service",
      scope: "Dynamic Landing Page + Admin CMS + Simple Customer Auth",
    }),
  );
});

router.use("/auth", authRoutes);

router.use("/", publicRoutes);
router.use("/", settingRoutes);
router.use("/", sectionRoutes);
router.use("/", serviceRoutes);
router.use("/", pricingRoutes);
router.use("/", mediaRoutes);
router.use("/", legalRoutes);

export default router;