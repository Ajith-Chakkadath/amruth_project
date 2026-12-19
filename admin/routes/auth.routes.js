import express from 'express'
import {
  login,
  forgotPassword,
  verifyOtp,
  resetPassword,
  logout,
  getMe,
  refreshAdminAccessToken,
} from '../controllers/adminAuth.controller.js'

import { verifyAdminToken } from '../middleware/adminAuth.middleware.js'

const router = express.Router()

/* ═══════════════════════════════
   ✅ PUBLIC ROUTES (NO TOKEN)
═══════════════════════════════ */
router.post('/login',           login)
router.post('/forgot-password', forgotPassword)
router.post('/verify-otp',      verifyOtp)
router.post('/reset-password',  resetPassword)
router.post('/refresh-token',  refreshAdminAccessToken) 

/* ═══════════════════════════════
   🔐 PROTECTED ROUTES
═══════════════════════════════ */
router.post('/logout', verifyAdminToken, logout)
router.get('/me',      verifyAdminToken, getMe)

export default router