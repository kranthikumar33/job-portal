import express from "express";
import authenticateToken from "../middleware/isAuthenticated.js";
import { postJob, getAllJobs, getJobById, getAdminJob, deleteJob, updateJob } from "../controllers/job.controller.js";

const router = express.Router();

router.route("/post").post(authenticateToken, postJob);
router.route("/get").get(getAllJobs);
router.route("/getadminjobs").get(authenticateToken, getAdminJob);
router.route("/get/:id").get(getJobById);
router.route("/delete/:id").delete(authenticateToken, deleteJob);
router.route("/update/:id").put(authenticateToken, updateJob);

export default router;