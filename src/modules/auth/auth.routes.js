import { Router } from "express";
import rateLimit from "express-rate-limit";

import validate from "../../middlewares/validate.middleware.js";
import { protect } from "../../middlewares/auth.middleware.js";
import { loginSchema, registerSchema } from "./auth.validation.js";
import {
  adminLogin,
  getMe,
  login,
  logout,
  registerCustomer,
} from "./auth.controller.js";

const router = Router();

const adminLoginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many admin login attempts. Please try again later.",
  },
});

/*
  Customer register/login:
  ملاحظة:
  بما أنك ستستخدم eTermin للزبائن، يمكنك لاحقًا حذف أو تعطيل /register و /login العامين.
*/
router.post("/register", validate(registerSchema), registerCustomer);
router.post("/login", validate(loginSchema), login);

/*
  Admin login only:
  هذا هو المسار الذي يجب أن تستخدمه صفحة /nh-kfz/login في الفرونت.
*/
router.post("/admin/login", adminLoginLimiter, validate(loginSchema), adminLogin);

router.get("/me", protect, getMe);
router.post("/logout", logout);

export default router;