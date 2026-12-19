import express from "express";

import {
  getMeeting,
  joinMeeting,
  leaveMeeting,
} from "../../controllers/meeting.controller.js";

import { verifyToken } from "../../middlewares/auth.middleware.js";

const router = express.Router();

router.use(verifyToken);

// Get meeting status — check if live before joining
// GET /api/user/meetings/:eventId
router.get("/:eventId", getMeeting);

// Join meeting — user appears in participant grid
// POST /api/user/meetings/:eventId/join
router.post("/:eventId/join", joinMeeting);

// Leave meeting — red end-call button
// POST /api/user/meetings/:eventId/leave
router.post("/:eventId/leave", leaveMeeting);

export default router;