import express from "express";
import { getMyEventReviews } from "../controllers/review.controller.js";
import { verifyOrganizerToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Organizer dashboard reviews
router.get("/my-reviews", verifyOrganizerToken, getMyEventReviews);

export default router;