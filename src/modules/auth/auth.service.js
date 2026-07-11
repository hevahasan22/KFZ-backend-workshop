import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import User from "../users/user.model.js";
import ApiError from "../../utils/ApiError.js";
import env from "../../config/env.js";

const signToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
      role: user.role,
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
      issuer: env.jwtIssuer,
      audience: env.jwtAudience,
      jwtid: randomUUID(),
    },
  );
};

const sanitizeUser = (user) => {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const registerCustomerService = async (payload) => {
  const existingUser = await User.findOne({ email: payload.email });

  if (existingUser) {
    throw new ApiError(409, "Email is already registered");
  }

  const user = await User.create({
    fullName: payload.fullName,
    email: payload.email,
    password: payload.password,
    role: "customer",
  });

  const token = signToken(user);

  return {
    user: sanitizeUser(user),
    token,
  };
};

export const loginService = async (payload) => {
  const user = await User.findOne({ email: payload.email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "This account is disabled");
  }

  const isPasswordCorrect = await user.comparePassword(payload.password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signToken(user);

  return {
    user: sanitizeUser(user),
    token,
  };
};

export const adminLoginService = async (payload) => {
  const user = await User.findOne({ email: payload.email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "This account is disabled");
  }

  if (user.role !== "admin") {
    throw new ApiError(403, "Admin access only");
  }

  const isPasswordCorrect = await user.comparePassword(payload.password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signToken(user);

  return {
    user: sanitizeUser(user),
    token,
  };
};

export const getMeService = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (!user.isActive) {
    throw new ApiError(403, "This account is disabled");
  }

  return sanitizeUser(user);
};

export const createAdminIfNotExistsService = async () => {
  if (!env.adminEmail || !env.adminPassword || !env.adminName) {
    throw new ApiError(
      500,
      "Admin seed values are missing. Please set ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD in .env",
    );
  }

  const existingAdmin = await User.findOne({ email: env.adminEmail });

  if (existingAdmin) {
    return {
      created: false,
      message: "Admin already exists",
      admin: sanitizeUser(existingAdmin),
    };
  }

  const admin = await User.create({
    fullName: env.adminName,
    email: env.adminEmail,
    password: env.adminPassword,
    role: "admin",
  });

  return {
    created: true,
    message: "Admin created successfully",
    admin: sanitizeUser(admin),
  };
};