import Organizer from '../models/Organizer.model.js'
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

// ✅ Sign Up
export const registerOrganizer = asyncHandler(async (req, res) => {
  const { email, password, confirmPassword } = req.body

  if (!email || !password || !confirmPassword) {
    return errorResponse(res, 400, 'All fields are required')
  }

  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, 'Invalid email format')
  }

  if (!passwordRegex.test(password)) {
    return errorResponse(res, 400, 'Password must have 8+ chars, one uppercase, one number, one special character')
  }

  if (password !== confirmPassword) {
    return errorResponse(res, 400, 'Passwords do not match')
  }

  const existing = await Organizer.findOne({ email })
  if (existing) {
    return errorResponse(res, 409, 'Email already registered')
  }

  const organizer = await Organizer.create({ email, password })

  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  const hashedOtp = await bcrypt.hash(otp, 10)

  organizer.emailVerificationOtp = hashedOtp
  organizer.emailVerificationOtpExpiry = new Date(Date.now() + 10 * 60 * 1000)
  await organizer.save()

  await sendEmail({
    to: organizer.email,
    subject: 'Verify your MeetNex organizer account',
    html: `<h2>Your verification OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`,
  })

  return successResponse(
    res, 201,
    'Registration successful. Please verify OTP sent to your email.',
    { email: organizer.email }
  )
})

// ✅ Verify Email OTP
export const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body

  if (!email || !otp) {
    return errorResponse(res, 400, 'Email and OTP are required')
  }

  const organizer = await Organizer.findOne({ email }).select(
    '+emailVerificationOtp +emailVerificationOtpExpiry'
  )

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  if (organizer.isEmailVerified) {
    return errorResponse(res, 400, 'Email already verified')
  }

  if (!organizer.emailVerificationOtp || !organizer.emailVerificationOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found. Please register again.')
  }

  if (organizer.emailVerificationOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired. Please request a new one.')
  }

  const isMatch = await bcrypt.compare(otp, organizer.emailVerificationOtp)
  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  organizer.isEmailVerified = true
  organizer.emailVerificationOtp = null
  organizer.emailVerificationOtpExpiry = null
  await organizer.save()

  return successResponse(res, 200, 'Email verified successfully. You can now log in.')
})

// ✅ Sign In
export const loginOrganizer = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return errorResponse(res, 400, 'Email and password are required');
  }

  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, 'Invalid email format');
  }

  const organizer = await Organizer.findOne({
    email,
    isDeleted: { $ne: true },
    isActive: true,
  }).select('+password');

  if (!organizer) {
    return errorResponse(res, 401, 'Invalid email or password');
  }

  const isMatch = await organizer.comparePassword(password);

  if (!isMatch) {
    return errorResponse(res, 401, 'Invalid email or password');
  }

  if (!organizer.isEmailVerified) {
    return errorResponse(res, 403, 'Please verify your email before logging in');
  }

  const accessToken = generateAccessToken({
    id: organizer._id,
    role: organizer.role,
    type: 'organizer',
  });

  const refreshToken = generateRefreshToken({
    id: organizer._id,
    role: organizer.role,
    type: 'organizer',
  });

  // 💾 Save in DB
  organizer.refreshToken = refreshToken;
  await organizer.save();

  // 🍪 SET COOKIE (VERY IMPORTANT)
  res.cookie("organizerRefreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: "lax",
    path: "/",
  });

  return successResponse(res, 200, 'Login successful', {
    organizer: organizer.toSafeObject(),
    accessToken,
    refreshToken, // also return in body for mobile clients that can't use cookies
  });
});

export const refreshOrganizerAccessToken = asyncHandler(async (req, res) => {
  // 🍪 Get token from cookie
  const refreshToken = req.cookies?.organizerRefreshToken;

  if (!refreshToken) {
    return errorResponse(res, 401, "Refresh token missing");
  }

  try {
    // 🔍 Verify token
    const decoded = verifyRefreshToken(refreshToken);
    if (decoded.type !== 'organizer') {
      return errorResponse(res, 403, 'Invalid refresh token');
    }
    // 🔍 Find organizer using ID from token
    const organizer = await Organizer.findOne({
      _id: decoded.id,
      isDeleted: { $ne: true },
      isActive: true,
    }).select("+refreshToken");

    if (!organizer) {
      return errorResponse(res, 403, "Organizer not found");
    }

    // 🔒 Match token with DB
    if (organizer.refreshToken !== refreshToken) {
      return errorResponse(res, 403, "Invalid refresh token");
    }

    // 🔑 Generate new access token
    const newAccessToken = generateAccessToken({
      id: organizer._id,
      role: organizer.role,
      type: 'organizer',
    });

    return successResponse(res, 200, "Access token refreshed", {
      accessToken: newAccessToken,
    });

  } catch (err) {
    return errorResponse(res, 403, 'Invalid or expired refresh token');
  }
});

// ✅ Forgot Password
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body

  if (!email) {
    return errorResponse(res, 400, 'Email is required')
  }

  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, 'Invalid email format')
  }

  const organizer = await Organizer.findOne({ email })
  if (!organizer) {
    return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString()
  const hashedOtp = await bcrypt.hash(otp, 10)

  organizer.resetPasswordOtp = hashedOtp
  organizer.resetPasswordOtpExpiry = new Date(Date.now() + 10 * 60 * 1000)
  await organizer.save()

  await sendEmail({
    to: organizer.email,
    subject: 'Reset your MeetNex password',
    html: `<h2>Your OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`,
  })

  return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')
})

// ✅ Verify Forgot Password OTP
export const verifyForgotPasswordOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body

  if (!email || !otp) {
    return errorResponse(res, 400, 'Email and OTP are required')
  }

  const organizer = await Organizer.findOne({ email }).select(
    '+resetPasswordOtp +resetPasswordOtpExpiry'
  )

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  if (!organizer.resetPasswordOtp || !organizer.resetPasswordOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found. Please request a new one.')
  }

  if (organizer.resetPasswordOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired. Please request a new one.')
  }

  const isMatch = await bcrypt.compare(otp, organizer.resetPasswordOtp)
  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  return successResponse(res, 200, 'OTP verified. You can now reset your password.')
})

// ✅ Reset Password (from Forgot Password flow — matches your UI)
export const resetPasswordWithOtp = asyncHandler(async (req, res) => {
  const { email, otp, password, confirmPassword } = req.body

  if (!email || !otp || !password || !confirmPassword) {
    return errorResponse(res, 400, 'All fields are required')
  }

  if (password !== confirmPassword) {
    return errorResponse(res, 400, 'Passwords do not match')
  }

  if (!passwordRegex.test(password)) {
    return errorResponse(res, 400, 'Password must have 8+ chars, one uppercase, one number, one special character')
  }

  const organizer = await Organizer.findOne({ email }).select(
    '+resetPasswordOtp +resetPasswordOtpExpiry'
  )

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  if (!organizer.resetPasswordOtp || !organizer.resetPasswordOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found. Please request a new one.')
  }

  if (organizer.resetPasswordOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired. Please request a new one.')
  }

  const isMatch = await bcrypt.compare(otp, organizer.resetPasswordOtp)
  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  organizer.password = password
  organizer.resetPasswordOtp = null
  organizer.resetPasswordOtpExpiry = null
  await organizer.save()

  return successResponse(res, 200, 'Password reset successful. You can now log in.')
})
