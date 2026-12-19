import { Router } from 'express'
import * as userAuthController from '../../controllers/userAuth.controller.js'
import verifyToken from '../../middlewares/auth.middleware.js'


const router = Router()

router.post('/register',    userAuthController.registerUser)
router.get('/verify-email', userAuthController.verifyEmail)
router.post('/login', userAuthController.loginUser)
// router.post('/send-login-otp', userAuthController.sendLoginOtp)
router.post('/verify-email-otp', userAuthController.verifyEmailOtp)
router.post('/forgot-password', userAuthController.forgotPassword)
router.post('/verify-forgot-otp', userAuthController.verifyForgotPasswordOtp)
router.post('/reset-password-otp', userAuthController.resetPasswordWithOtp)
router.post('/refresh', userAuthController.refreshAccessToken)






export default router