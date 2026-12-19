import jwt from 'jsonwebtoken'

export const generateAccessToken = (payload) => {
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '15m',
  })
}

export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY || '90d',
  })
}

export const generateEmailVerificationToken = (payload) => {
  return jwt.sign(payload, process.env.EMAIL_VERIFICATION_SECRET, {
    expiresIn: '24h',
  })
}

export const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
}

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET)
}

export const verifyEmailVerificationToken = (token) => {
  return jwt.verify(token, process.env.EMAIL_VERIFICATION_SECRET)
}

export const generatePasswordResetToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_RESET_SECRET, {
    expiresIn: '15m',
  })
}

export const verifyPasswordResetToken = (token) => {
  return jwt.verify(token, process.env.JWT_RESET_SECRET)
}