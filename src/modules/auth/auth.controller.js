import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import {
  adminLoginService,
  getMeService,
  loginService,
  registerCustomerService,
} from "./auth.service.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const registerCustomer = asyncHandler(async (req, res) => {
  const result = await registerCustomerService(req.body);

  return res
    .status(201)
    .cookie("accessToken", result.token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(new ApiResponse(201, "Customer registered successfully", result));
});

export const login = asyncHandler(async (req, res) => {
  const result = await loginService(req.body);

  return res
    .status(200)
    .cookie("accessToken", result.token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(new ApiResponse(200, "Login successful", result));
});

export const adminLogin = asyncHandler(async (req, res) => {
  const result = await adminLoginService(req.body);

  return res
    .status(200)
    .cookie("accessToken", result.token, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json(new ApiResponse(200, "Admin login successful", result));
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await getMeService(req.user.id);

  return res
    .status(200)
    .json(new ApiResponse(200, "Current user fetched successfully", { user }));
});

export const logout = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .json(new ApiResponse(200, "Logout successful"));
});