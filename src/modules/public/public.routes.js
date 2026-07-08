import { Router } from "express";
import { getPublicHome } from "./public.controller.js";

const router = Router();

router.get("/public/home", getPublicHome);

export default router;