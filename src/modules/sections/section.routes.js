import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import {
  createSectionSchema,
  updateSectionSchema,
} from "./section.validation.js";
import {
  createSection,
  deleteSection,
  getAdminSectionById,
  getAdminSections,
  getPublicSections,
  updateSection,
} from "./section.controller.js";

const router = Router();

router.get("/public/sections", getPublicSections);

router.get("/admin/sections", protect, adminOnly, getAdminSections);
router.get("/admin/sections/:id", protect, adminOnly, getAdminSectionById);
router.post(
  "/admin/sections",
  protect,
  adminOnly,
  validate(createSectionSchema),
  createSection,
);
router.patch(
  "/admin/sections/:id",
  protect,
  adminOnly,
  validate(updateSectionSchema),
  updateSection,
);
router.delete("/admin/sections/:id", protect, adminOnly, deleteSection);

export default router;