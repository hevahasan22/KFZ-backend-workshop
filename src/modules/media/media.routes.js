import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import { uploadImage } from "../../middlewares/upload.middleware.js";
import {
  updateMediaSchema,
  uploadMediaSchema,
} from "./media.validation.js";
import {
  deleteMedia,
  getAdminMedia,
  getAdminMediaById,
  getPublicMedia,
  updateMedia,
  uploadMedia,
} from "./media.controller.js";

const router = Router();

router.get("/public/media", getPublicMedia);

router.get("/admin/media", protect, adminOnly, getAdminMedia);
router.get("/admin/media/:id", protect, adminOnly, getAdminMediaById);

router.post(
  "/admin/media/upload",
  protect,
  adminOnly,
  uploadImage.single("image"),
  validate(uploadMediaSchema),
  uploadMedia,
);

router.patch(
  "/admin/media/:id",
  protect,
  adminOnly,
  validate(updateMediaSchema),
  updateMedia,
);

router.delete("/admin/media/:id", protect, adminOnly, deleteMedia);

export default router;