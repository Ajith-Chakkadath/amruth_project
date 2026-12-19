import express from 'express'
import {
  registerOrganizer,
  loginOrganizer,
  verifyEmailOtp,
  forgotPassword,
  verifyForgotPasswordOtp,
  resetPasswordWithOtp,
  refreshOrganizerAccessToken
} from '../controllers/auth.controller.js'

const router = express.Router()

// ✅ Auth Routes
router.get("/refresh", refreshOrganizerAccessToken);
router.post('/signup', registerOrganizer)
router.post('/verify-otp', verifyEmailOtp)
router.post('/login', loginOrganizer)
router.post('/forgot-password', forgotPassword)
router.post('/verify-forgot-otp', verifyForgotPasswordOtp)
router.post('/reset-password', resetPasswordWithOtp)
export default router