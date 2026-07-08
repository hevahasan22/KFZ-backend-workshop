import { Router } from "express";

import validate from "../../middlewares/validate.middleware.js";
import { protect, adminOnly } from "../../middlewares/auth.middleware.js";
import {
  createServiceSchema,
  updateServiceSchema,
} from "./service.validation.js";
import {
  createService,
  deleteService,
  getAdminServiceById,
  getAdminServices,
  getPublicServices,
  updateService,
} from "./service.controller.js";

const router = Router();

router.get("/public/services", getPublicServices);

router.get("/admin/services", protect, adminOnly, getAdminServices);
router.get("/admin/services/:id", protect, adminOnly, getAdminServiceById);

router.post(
  "/admin/services",
  protect,
  adminOnly,
  validate(createServiceSchema),
  createService,
);

router.patch(
  "/admin/services/:id",
  protect,
  adminOnly,
  validate(updateServiceSchema),
  updateService,
);

router.delete("/admin/services/:id", protect, adminOnly, deleteService);

export default router;