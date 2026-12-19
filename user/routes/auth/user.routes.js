import express from "express"
import { updateProfile } from "../controllers/user.controller.js"
import { upload } from "../middlewares/upload.js"
import { protect } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.put(
  "/update-profile",
  protect,
  upload.single("profileImage"),
  updateProfile
)

export default router