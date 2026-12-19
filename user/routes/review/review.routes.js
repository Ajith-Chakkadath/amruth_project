import express from "express";
import { submitFeedback } from "../../controllers/review.controller.js";
import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/submit-feedback", verifyToken, submitFeedback);

export default router;