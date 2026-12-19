import express from "express";
import { completeProfile } from "../../controllers/userAuth.controller.js";
import {upload} from "../../middlewares/upload.middleware.js";
import { verifyToken } from "../../../organizer/middlewares/auth.middleware.js";


const router = express.Router();

// PUT /api/user/profile
// router.put("/", authMiddleware, upload.single("profileImage"), updateProfile);

router.post("/", verifyToken, upload.single("profileImage"), completeProfile);

export default router;