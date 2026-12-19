import User from '../models/User.model.js'
import bcrypt from 'bcryptjs'
import { generateAccessToken, generateRefreshToken, generateEmailVerificationToken, verifyEmailVerificationToken, generatePasswordResetToken, verifyPasswordResetToken, verifyRefreshToken } from '../../utils/jwt.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import { sendEmail } from '../../utils/email.js'
import { verificationEmailTemplate } from '../../utils/emailTemplates.js'
import 'dotenv/config'
import { uploadImageToS3 } from '../../config/s3.js'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/

export const registerUser = asyncHandler(async (req, res) => {
  const { email, password, confirmPassword } = req.body

  if (!email || !password || !confirmPassword) {
    return errorResponse(res, 400, 'All fields are required')
  }

  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, 'Invalid email format')
  }

  if (!passwordRegex.test(password)) {
    return errorResponse(res, 400, 'Weak password')
  }

  if (password !== confirmPassword) {
    return errorResponse(res, 400, 'Passwords do not match')
  }

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return errorResponse(res, 409, 'Email already registered')
  }

  const user = await User.create({ email, password })

  // 🔥 Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  // Hash OTP
  const hashedOtp = await bcrypt.hash(otp, 10)

  user.emailVerificationOtp = hashedOtp
  user.emailVerificationOtpExpiry = new Date(Date.now() + 10 * 60 * 1000) // 10 min
  await user.save()

  // Send OTP email
  try {
  await sendEmail({
    to: user.email,
    subject: 'Verify your account',
    html: `<h2>Your verification OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`,
  })
} catch (err) {
  console.error("EMAIL ERROR:", err)
  return errorResponse(res, 500, 'Failed to send OTP email')
}

  return successResponse(
    res,
    201,
    'Registration successful. Please verify OTP sent to your email.',
    {
      email: user.email
    }
  )
})

export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.query

  if (!token) {
    return errorResponse(res, 400, 'Verification token missing')
  }

  const decoded = verifyEmailVerificationToken(token)

  const user = await User.findById(decoded.id).select('+emailVerificationToken')

  if (!user) {
    return errorResponse(res, 404, 'User not found')
  }

  if (user.isEmailVerified) {
    return errorResponse(res, 400, 'Email already verified')
  }

  if (user.emailVerificationToken !== token) {
    return errorResponse(res, 400, 'Invalid verification token')
  }

  if (user.emailVerificationExpiry < new Date()) {
    return errorResponse(res, 400, 'Verification token expired')
  }

  user.isEmailVerified = true
  user.emailVerificationToken = null
  user.emailVerificationExpiry = null
  await user.save()

  return successResponse(res, 200, 'Email verified successfully! You can now login.')
})


export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return errorResponse(res, 400, 'Email and password are required');
  }

  if (!emailRegex.test(email)) {
    return errorResponse(res, 400, 'Invalid email format');
  }

  const user = await User.findOne({ email }).select('+password');

  if (!user) {
    return errorResponse(res, 401, 'Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    return errorResponse(res, 401, 'Invalid email or password');
  }

  if (!user.isEmailVerified) {
    return errorResponse(res, 403, 'Please verify your email before logging in');
  }

  // 🔑 Generate tokens
  const accessToken = generateAccessToken({ id: user._id, type: 'user' });
  const refreshToken = generateRefreshToken({ id: user._id, type: 'user' });

  // 💾 Save refresh token in DB
  user.refreshToken = refreshToken;
  await user.save();

  // 🍪 Send refresh token as cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: "lax",
    path: "/",   // required for cross-origin
  });

  // ✅ Send response (ONLY ONE)
  return successResponse(res, 200, 'Login successful', {
    user: user.toSafeObject(),
    accessToken,
  });
});


export const refreshAccessToken = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;  // now should exist

  if (!refreshToken) {
    return errorResponse(res, 401, "Refresh token missing");
  }

  const user = await User.findOne({ refreshToken });

  if (!user) {
    return errorResponse(res, 403, "Invalid refresh token");
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    if (decoded.type !== 'user') {
      return errorResponse(res, 403, "Invalid refresh token");
    }

    const newAccessToken = generateAccessToken({ id: user._id, type: 'user' });

    return successResponse(res, 200, "Access token refreshed", {
      accessToken: newAccessToken,
    });
  } catch (err) {
    return errorResponse(res, 403, "Expired refresh token");
  }
});


export const verifyEmailOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body

  if (!email || !otp) {
    return errorResponse(res, 400, 'Email and OTP are required')
  }

  const user = await User.findOne({ email }).select('+emailVerificationOtp')

  if (!user) {
    return errorResponse(res, 404, 'User not found')
  }

  if (user.isEmailVerified) {
    return errorResponse(res, 400, 'Email already verified')
  }

  if (!user.emailVerificationOtp || !user.emailVerificationOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found')
  }

  if (user.emailVerificationOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired')
  }

  const isMatch = await bcrypt.compare(otp, user.emailVerificationOtp)

  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  // ✅ Mark verified
  user.isEmailVerified = true
  user.emailVerificationOtp = null
  user.emailVerificationOtpExpiry = null

  await user.save()

  return successResponse(res, 200, 'Email verified successfully')
})



export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body

  if (!email) {
    return errorResponse(res, 400, 'Email is required')
  }

  const user = await User.findOne({ email })

  if (!user) {
    return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')
  }

  // 🔥 Generate OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString()

  const hashedOtp = await bcrypt.hash(otp, 10)

  user.resetPasswordOtp = hashedOtp
  user.resetPasswordOtpExpiry = new Date(Date.now() + 10 * 60 * 1000) // 10 min

  await user.save()

  // Send email
  await sendEmail({
    to: user.email,
    subject: 'Reset Password OTP',
    html: `<h2>Your OTP is: ${otp}</h2><p>Valid for 10 minutes</p>`,
  })

  return successResponse(res, 200, 'If an account exists, an OTP has been sent to your email')
})

export const verifyForgotPasswordOtp = asyncHandler(async (req, res) => {
  const { email, otp } = req.body

  if (!email || !otp) {
    return errorResponse(res, 400, 'Email and OTP required')
  }

  const user = await User.findOne({ email }).select('+resetPasswordOtp')

  if (!user) {
    return errorResponse(res, 404, 'User not found')
  }

  if (!user.resetPasswordOtp || !user.resetPasswordOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found')
  }

  if (user.resetPasswordOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired')
  }

  const isMatch = await bcrypt.compare(otp, user.resetPasswordOtp)

  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  return successResponse(res, 200, 'OTP verified')
})

export const resetPasswordWithOtp = asyncHandler(async (req, res) => {
  const { email, otp, password, confirmPassword } = req.body

  if (!email || !otp || !password || !confirmPassword) {
    return errorResponse(res, 400, 'All fields required')
  }

  if (password !== confirmPassword) {
    return errorResponse(res, 400, 'Passwords do not match')
  }

  if (!passwordRegex.test(password)) {
    return errorResponse(res, 400, 'Weak password')
  }

  const user = await User.findOne({ email }).select('+resetPasswordOtp')

  if (!user) {
    return errorResponse(res, 404, 'User not found')
  }

  if (!user.resetPasswordOtp || !user.resetPasswordOtpExpiry) {
    return errorResponse(res, 400, 'No OTP found')
  }

  if (user.resetPasswordOtpExpiry < new Date()) {
    return errorResponse(res, 400, 'OTP expired')
  }

  const isMatch = await bcrypt.compare(otp, user.resetPasswordOtp)

  if (!isMatch) {
    return errorResponse(res, 400, 'Invalid OTP')
  }

  // ✅ Update password
  user.password = password
  user.resetPasswordOtp = null
  user.resetPasswordOtpExpiry = null

  await user.save()

  return successResponse(res, 200, 'Password reset successful')
})

