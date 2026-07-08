import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import { updateSettingSchema } from "./setting.validation.js";
import {
  getAdminSettings,
  getPublicSettings,
  updateAdminSettings,
} from "./setting.controller.js";

const router = Router();

router.get("/public/settings", getPublicSettings);

router.get("/admin/settings", protect, adminOnly, getAdminSettings);
router.patch(
  "/admin/settings",
  protect,
  adminOnly,
  validate(updateSettingSchema),
  updateAdminSettings,
);

export default router;