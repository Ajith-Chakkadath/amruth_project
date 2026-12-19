import express from 'express'
import multer from 'multer'
import {
  getProfile,
  updateProfile,
  completeProfile
} from '../controllers/organizer.controller.js'
import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'

const router = express.Router()
const upload = multer({ storage: multer.memoryStorage() })

// ✅ Profile Routes
router.get('/profile', verifyOrganizerToken, getProfile)
router.put('/profile/update', verifyOrganizerToken, upload.single('file'), updateProfile)
router.post('/profile/complete', verifyOrganizerToken, upload.single('file'), completeProfile)

export default router