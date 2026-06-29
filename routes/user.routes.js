import express from "express";
import { login, register, updateProfile, logout } from "../controllers/user.controller.js";
import authenticateToken from "../middleware/isAuthenticated.js";
import { upload } from "../config/cloudinary.js";

const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(
  authenticateToken,
  upload.single("resume"),
  updateProfile
);

export default router;