import Admin from '../models/Admin.model.js'
import bcrypt from 'bcryptjs'
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../../utils/jwt.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import { sendEmail } from '../../utils/email.js'
import 'dotenv/config'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/

// ═════════════════════════════════════════════════════════════
// ✅ LOGIN
// ═════════════════════════════════════════════════════════════
export const login = asyncHandler(async (req, res) => {
  let { email, password } = req.body

  if (!email || !password)
    return errorResponse(res, 400, 'Email and password are required')

  email = email.toLowerCase().trim()

  if (!emailRegex.test(email))
    return errorResponse(res, 400, 'Invalid email format')

  const admin = await Admin.findOne({
    email,
    isActive: true,
    role: 'admin',
  }).select('+password')

  if (!admin)
    return errorResponse(res, 401, 'Invalid email or password')

  const isMatch = await admin.comparePassword(password)
  if (!isMatch)
    return errorResponse(res, 401, 'Invalid email or password')

  const accessToken = generateAccessToken({
    id: admin._id,
    role: admin.role,
    type: 'admin',
  })

  const refreshToken = generateRefreshToken({
    id: admin._id,
    type: 'admin',
  })

  admin.refreshToken = refreshToken
  admin.lastLogin = new Date()
  await admin.save({ validateBeforeSave: false })

  res.cookie('adminRefreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })

  return successResponse(res, 200, 'Login successful', {
    admin: admin.toSafeObject(),
    accessToken,
  })
})

// ═════════════════════════════════════════════════════════════
// ✅ REFRESH TOKEN
// ═════════════════════════════════════════════════════════════
export const refreshAdminAccessToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.adminRefreshToken

  if (!refreshToken)
    return errorResponse(res, 401, 'Refresh token missing')

  try {
    const decoded = verifyRefreshToken(refreshToken)

    const admin = await Admin.findById(decoded.id).select('+refreshToken')

    if (!admin || admin.role !== 'admin')
      return errorResponse(res, 403, 'Admin not found')

    if (admin.refreshToken !== refreshToken)
      return errorResponse(res, 403, 'Invalid refresh token')

    const newAccessToken = generateAccessToken({
      id: admin._id,
      role: admin.role,
      type: 'admin',
    })

    return successResponse(res, 200, 'Access token refreshed', {
      accessToken: newAccessToken,
    })

  } catch (err) {
    return errorResponse(res, 403, 'Invalid or expired refresh token')
  }
})

// ═════════════════════════════════════════════════════════════
// ✅ FORGOT PASSWORD (OTP)
// ═════════════════════════════════════════════════════════════
export const forgotPassword = asyncHandler(async (req, res) => {
  let { email } = req.body

  if (!email)
    return errorResponse(res, 400, 'Email is required')

  email = email.toLowerCase().trim()

  if (!emailRegex.test(email))
    return errorResponse(res, 400, 'Invalid email format')

  const admin = await Admin.findOne({ email })

  if (!admin)
    return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')

  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  const hashedOtp = await bcrypt.hash(otp, 10)

  admin.resetOtp = hashedOtp
  admin.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000)
  await admin.save()

  await sendEmail({
    to: admin.email,
    subject: 'Reset your admin password',
    html: `<h2>Your OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`,
  })

  return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')
})

// ═════════════════════════════════════════════════════════════
// ✅ VERIFY OTP
// ═════════════════════════════════════════════════════════════
export const verifyOtp = asyncHandler(async (req, res) => {
  let { email, otp } = req.body

  if (!email || !otp)
    return errorResponse(res, 400, 'Email and OTP required')

  email = email.toLowerCase().trim()

  const admin = await Admin.findOne({ email }).select(
    '+resetOtp +resetOtpExpires'
  )

  if (!admin)
    return errorResponse(res, 404, 'Admin not found')

  if (!admin.resetOtp || !admin.resetOtpExpires)
    return errorResponse(res, 400, 'No OTP found')

  if (admin.resetOtpExpires < new Date())
    return errorResponse(res, 400, 'OTP expired')

  const isMatch = await bcrypt.compare(otp, admin.resetOtp)
  if (!isMatch)
    return errorResponse(res, 400, 'Invalid OTP')

  return successResponse(res, 200, 'OTP verified')
})

// ═════════════════════════════════════════════════════════════
// ✅ RESET PASSWORD
// ═════════════════════════════════════════════════════════════
export const resetPassword = asyncHandler(async (req, res) => {
  let { email, otp, password, confirmPassword } = req.body

  if (!email || !otp || !password || !confirmPassword)
    return errorResponse(res, 400, 'All fields required')

  email = email.toLowerCase().trim()

  if (password !== confirmPassword)
    return errorResponse(res, 400, 'Passwords do not match')

  if (!passwordRegex.test(password))
    return errorResponse(res, 400, 'Weak password')

  const admin = await Admin.findOne({ email }).select(
    '+resetOtp +resetOtpExpires'
  )

  if (!admin)
    return errorResponse(res, 404, 'Admin not found')

  if (admin.resetOtpExpires < new Date())
    return errorResponse(res, 400, 'OTP expired')

  const isMatch = await bcrypt.compare(otp, admin.resetOtp)
  if (!isMatch)
    return errorResponse(res, 400, 'Invalid OTP')

  admin.password = password
  admin.resetOtp = null
  admin.resetOtpExpires = null

  await admin.save()

  return successResponse(res, 200, 'Password reset successful')
})

// ═════════════════════════════════════════════════════════════
// ✅ LOGOUT
// ═════════════════════════════════════════════════════════════
export const logout = asyncHandler(async (req, res) => {
  await Admin.findByIdAndUpdate(req.admin.id, {
    $set: { refreshToken: null },
  })

  res.clearCookie('adminRefreshToken', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })

  return successResponse(res, 200, 'Logged out successfully')
})

// ═════════════════════════════════════════════════════════════
// ✅ GET ME
// ═════════════════════════════════════════════════════════════
export const getMe = asyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.admin.id)

  if (!admin)
    return errorResponse(res, 404, 'Admin not found')

  return successResponse(res, 200, 'Admin fetched', {
    admin: admin.toSafeObject(),
  })
})
