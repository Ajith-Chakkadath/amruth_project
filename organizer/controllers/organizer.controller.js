import Organizer from '../models/Organizer.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import { uploadImageToS3 } from '../../config/s3.js'

// ✅ Get Profile
export const getProfile = asyncHandler(async (req, res) => {
  const organizer = await Organizer.findById(req.organizer.id)

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  return successResponse(res, 200, 'Profile fetched', organizer.toSafeObject())
})

// ✅ Update Profile (name, bio, organizationName, logo)
export const updateProfile = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { organizationName, bio } = req.body

  const updateData = {}
  if (organizationName !== undefined) updateData.organizationName = organizationName
  if (bio !== undefined) updateData.bio = bio

  // Organization logo upload
  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, { folder: 'organizer/logos' })
    updateData.organizationLogo = uploaded.url
  }

  const organizer = await Organizer.findByIdAndUpdate(
    organizerId,
    { $set: updateData },
    { new: true }
  )

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  return successResponse(res, 200, 'Profile updated', organizer.toSafeObject())
})

// ✅ Complete Profile (matches your UI: logo, industry, bio, sector, location)
export const completeProfile = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { industry, bio, sector, location } = req.body

  if (!industry || !sector || !location) {
    return errorResponse(res, 400, 'Industry, sector and location are required')
  }

  const updateData = {}
  if (industry !== undefined) updateData.industry = industry
  if (bio !== undefined) updateData.bio = bio
  if (sector !== undefined) updateData.sector = sector
  if (location !== undefined) updateData.location = location
  updateData.profileCompleted = true

  // Organization logo upload
  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, { folder: 'organizer/logos' })
    updateData.organizationLogo = uploaded.url
  }

  const organizer = await Organizer.findByIdAndUpdate(
    organizerId,
    { $set: updateData },
    { new: true }
  )

  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found')
  }

  return successResponse(res, 200, 'Profile setup complete', organizer.toSafeObject())
})