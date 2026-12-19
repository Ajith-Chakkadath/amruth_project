import express from 'express'
import {
  getProfile,
  updateProfile,
  changePassword,
  getSettings,
  toggleNotifications,
  getPrivacyPolicy,
  deleteAccount,
  logout,
} from '../controllers/organizerProfile.controller.js'

import { completeProfile } from '../controllers/organizerProfile.controller.js'

import { verifyOrganizerToken } from '../middlewares/auth.middleware.js'
import { upload }   from '../middlewares/upload.middleware.js'

const router = express.Router()

router.use(verifyOrganizerToken)

// GET  /api/organizer/profile
router.get('/', getProfile)

router.post('/complete',upload.single('profileImage'), completeProfile)

// PUT  /api/organizer/profile
router.put('/', upload.single('profileImage'), updateProfile)

// PUT  /api/organizer/profile/change-password
router.put('/change-password', verifyOrganizerToken, changePassword)

// GET  /api/organizer/profile/settings
router.get('/settings', getSettings)

// PUT  /api/organizer/profile/settings/notifications
router.put('/settings/notifications', toggleNotifications)

// GET  /api/organizer/profile/privacy-policy
router.get('/privacy-policy', getPrivacyPolicy)

// POST /api/organizer/profile/logout
router.post('/logout', logout)

// DELETE /api/organizer/profile
router.delete('/', deleteAccount)

export default router