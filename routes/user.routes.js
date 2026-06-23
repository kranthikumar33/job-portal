import express from "express";
// routes/user.route.js
import { login, register, updateProfile,logout } from "../controllers/user.controller.js";
import authenticateToken from "../middleware/isAuthenticated.js";
const router = express.Router();

router.route("/register").post(register);
router.route("/login").post(login);
router.route("/profile/update").post(authenticateToken, updateProfile);
router.route("/logout").get(logout);
export default router;