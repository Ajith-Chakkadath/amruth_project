import express from 'express'
import {
  getProfile,
  completeProfile,
  updateProfile,
  changePassword,
  toggleNotifications,
  deleteAccount,
  getBlockedUsers,
  blockUser,
  unblockUser,
  logout,
  saveInterests,
  getMyConnections,
} from '../../controllers/profile.controller.js'

import { verifyToken } from '../../middlewares/auth.middleware.js'
import { upload } from '../../middlewares/upload.middleware.js'

const router = express.Router()

// Apply auth middleware
router.use(verifyToken)

// ── Profile ─────────────────────────────────

router.get('/me', getProfile)
router.get('/connections', getMyConnections)

router.put('/complete', upload.single('profileImage'), completeProfile)

router.post('/interests', saveInterests)

router.put('/update', upload.single('profileImage'), updateProfile)

router.post('/logout', logout)

router.delete('/delete', deleteAccount)

// ── Account Settings ───────────────────────

router.put('/change-password', changePassword)

router.put('/notifications', toggleNotifications)

// ── Blocked Users ──────────────────────────

router.get('/blocked', getBlockedUsers)

router.post('/block/:userId', blockUser)

router.delete('/block/:userId', unblockUser)

export default router