import express from "express";
import { login, register, updateProfile, logout, getMe } from "../controllers/user.controller.js";
import authenticateToken from "../middleware/isAuthenticated.js";
import { upload } from "../config/cloudinary.js";
import { registerValidation, loginValidation } from "../middleware/validators.js";

const router = express.Router();

router.route("/register").post(registerValidation, register);
router.route("/login").post(loginValidation, login);
router.route("/logout").get(logout);
router.route("/me").get(authenticateToken, getMe);
router.route("/profile/update").post(
  authenticateToken,
  upload.single("resume"),
  updateProfile
);

export default router;