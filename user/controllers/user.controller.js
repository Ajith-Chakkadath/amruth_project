import User from "../models/User.model.js"
import asyncHandler from "../utils/asyncHandler.js"
import { successResponse, errorResponse } from "../utils/apiResponse.js"

export const updateProfile = asyncHandler(async (req, res) => {
  const userId = req.user.id // from auth middleware

  const { name, designation, bio } = req.body

  const user = await User.findById(userId)

  if (!user) {
    return errorResponse(res, 404, "User not found")
  }

  // update fields
  if (name) user.name = name
  if (designation) user.designation = designation
  if (bio) user.bio = bio

  // handle image
  if (req.file) {
    user.profileImage = `/uploads/${req.file.filename}`
  }

  await user.save()

  return successResponse(res, 200, "Profile updated", {
    user: user.toSafeObject(),
  })
})