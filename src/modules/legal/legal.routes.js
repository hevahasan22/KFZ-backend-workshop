import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import { upsertLegalSchema } from "./legal.validation.js";
import {
  getAdminLegalByType,
  getAdminLegalPages,
  getPublicLegal,
  upsertLegal,
} from "./legal.controller.js";

const router = Router();

router.get("/public/legal/:type", getPublicLegal);

router.get("/admin/legal", protect, adminOnly, getAdminLegalPages);
router.get("/admin/legal/:type", protect, adminOnly, getAdminLegalByType);

router.patch(
  "/admin/legal/:type",
  protect,
  adminOnly,
  validate(upsertLegalSchema),
  upsertLegal,
);

export default router;