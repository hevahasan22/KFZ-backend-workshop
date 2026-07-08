import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import {
  createPricingSchema,
  updatePricingSchema,
} from "./pricing.validation.js";
import {
  createPricing,
  deletePricing,
  getAdminPricing,
  getAdminPricingById,
  getPublicPricing,
  updatePricing,
} from "./pricing.controller.js";

const router = Router();

router.get("/public/pricing", getPublicPricing);

router.get("/admin/pricing", protect, adminOnly, getAdminPricing);
router.get("/admin/pricing/:id", protect, adminOnly, getAdminPricingById);

router.post(
  "/admin/pricing",
  protect,
  adminOnly,
  validate(createPricingSchema),
  createPricing,
);

router.patch(
  "/admin/pricing/:id",
  protect,
  adminOnly,
  validate(updatePricingSchema),
  updatePricing,
);

router.delete("/admin/pricing/:id", protect, adminOnly, deletePricing);

export default router;