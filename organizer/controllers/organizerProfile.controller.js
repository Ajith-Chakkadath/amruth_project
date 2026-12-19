import Organizer      from '../models/Organizer.model.js'
import Event          from '../models/Event.model.js'
import Registration   from '../../user/models/Registration.model.js'
import Review         from '../models/Review.model.js'
import { uploadImageToS3, deleteFileFromS3 } from '../../config/s3.js'
import { successResponse, errorResponse }     from '../../utils/apiResponse.js'
import asyncHandler   from '../../utils/asyncHandler.js'
import bcrypt         from 'bcryptjs'

// ═════════════════════════════════════════════════════════════
// 1. GET ORGANIZER PROFILE
//    Screen: Profile — name, designation, company, bio,
//            stats (events hosted, total attendees, avg rating)
//            recent reviews
//
//    GET /api/organizer/profile
// ═════════════════════════════════════════════════════════════
export const getProfile = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id

  const organizer = await Organizer.findById(organizerId)
    .select('-password -refreshToken')
    .lean()

  if (!organizer) return errorResponse(res, 404, 'Organizer not found')

  // ── Stats: events hosted ─────────────────────────────────
  const eventsHosted = await Event.countDocuments({
    organizer: organizerId,
    status   : { $in: ['published', 'completed'] },
  })

  // ── Stats: total attendees across all events ─────────────
  const attendeeResult = await Event.aggregate([
    { $match: { organizer: organizer._id, status: { $in: ['published', 'completed'] } } },
    { $project: { count: { $size: { $ifNull: ['$attendees', []] } } } },
    { $group: { _id: null, total: { $sum: '$count' } } },
  ])
  const totalAttendees = attendeeResult[0]?.total || 0

  // ── Stats: average rating from reviews ───────────────────
  const ratingResult = await Review.aggregate([
    { $match: { organizer: organizer._id } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ])
  const avgRating   = ratingResult[0]?.avg
    ? Math.round(ratingResult[0].avg * 10) / 10
    : 0
  const reviewCount = ratingResult[0]?.count || 0

  // ── Recent reviews (last 5) ──────────────────────────────
  const recentReviews = await Review.find({ organizer: organizerId })
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('user', 'name profileImage')
    .populate('event', 'title')
    .lean()

  return successResponse(res, 200, 'Profile fetched', {
    profile: {
      id              : organizer._id,
      name            : organizer.name,
      email           : organizer.email,
      phone           : organizer.phone          || null,
      profileImage    : organizer.profileImage   || null,
      designation     : organizer.designation    || null,
      company         : organizer.company        || null,
      bio             : organizer.bio            || null,
      organizationName: organizer.organizationName || null,
      organizationLogo: organizer.organizationLogo || null,
      notificationsEnabled: organizer.notificationsEnabled ?? true,
      profileCompleted: organizer.profileCompleted ?? false,
    },
    stats: {
      eventsHosted,
      totalAttendees,
      avgRating,
      reviewCount,
    },
    recentReviews: recentReviews.map((r) => ({
      id         : r._id,
      user       : {
        name        : r.user?.name         || 'Anonymous',
        profileImage: r.user?.profileImage || null,
      },
      rating   : r.rating,
      comment  : r.comment,
      eventTitle: r.event?.title || null,
      createdAt: r.createdAt,
    })),
  })
})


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
  if (req.logo) {
    const uploaded = await uploadImageToS3(req.logo, { folder: 'organizer/logos' })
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

// ═════════════════════════════════════════════════════════════
// 2. UPDATE PROFILE (Edit Profile screen)
//    Screen: Edit Profile — Name, Designation, Bio + avatar
//
//    PUT /api/organizer/profile
//    Form-data: name?, designation?, company?, bio? + profileImage?
// ═════════════════════════════════════════════════════════════
export const updateProfile = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { name, designation, company, bio, organizationName } = req.body

  const organizer = await Organizer.findById(organizerId)
  if (!organizer) return errorResponse(res, 404, 'Organizer not found')

  const update = {}
  if (name?.trim())             update.name             = name.trim()
  if (designation !== undefined) update.designation     = designation?.trim() || null
  if (company !== undefined)     update.company         = company?.trim()     || null
  if (bio !== undefined)         update.bio             = bio?.trim()         || null
  if (organizationName !== undefined) update.organizationName = organizationName?.trim() || null


  // Upload new profile image if provided
  if (req.file) {
    // Delete old image from S3 if exists
    if (organizer.profileImage) {
      try { await deleteFileFromS3(organizer.profileImage) } catch { /* ignore */ }
    }
    const uploaded       = await uploadImageToS3(req.file, { folder: 'organizer/profiles' })
    update.profileImage  = uploaded.url
  }

  const updated = await Organizer.findByIdAndUpdate(
    organizerId,
    { $set: update },
    { new: true }
  ).select('-password -refreshToken').lean()


  return successResponse(res, 200, 'Profile updated successfully', {
    profile: {
      id          : updated._id,
      name        : updated.name,
      email       : updated.email,
      profileImage: updated.profileImage   || null,
      designation : updated.designation    || null,
      company     : updated.company        || null,
      bio         : updated.bio            || null,
      organizationName: updated.organizationName || null,
    },
    
  })
})

// ═════════════════════════════════════════════════════════════
// 3. CHANGE PASSWORD
//    Screen: Change Password — Enter Password + Confirm Password
//
//    PUT /api/organizer/profile/change-password
//    Body: { currentPassword, newPassword, confirmPassword }
// ═════════════════════════════════════════════════════════════
export const changePassword = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id; // ✅ from auth middleware
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword || !newPassword || !confirmPassword) {
    return errorResponse(res, 400, 'All password fields are required');
  }

  if (newPassword !== confirmPassword) {
    return errorResponse(res, 400, 'New password and confirm password do not match');
  }

  if (newPassword.length < 6) {
    return errorResponse(res, 400, 'New password must be at least 6 characters');
  }

  if (newPassword === currentPassword) {
    return errorResponse(res, 400, 'New password must be different from current password');
  }

  // ✅ get organizer with password
  const organizer = await Organizer.findById(organizerId).select('+password');
  if (!organizer) {
    return errorResponse(res, 404, 'Organizer not found');
  }

  // ✅ compare current password
  const isMatch = await organizer.comparePassword(currentPassword);
  if (!isMatch) {
    return errorResponse(res, 400, 'Current password is incorrect');
  }

  // ✅ set new password (DO NOT hash here)
  organizer.password = newPassword;

  await organizer.save();

  return successResponse(res, 200, 'Password changed successfully');
});

// ═════════════════════════════════════════════════════════════
// 4. GET SETTINGS
//    Screen: Account Setting — Notification toggle + menu items
//
//    GET /api/organizer/profile/settings
// ═════════════════════════════════════════════════════════════
export const getSettings = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id

  const organizer = await Organizer.findById(organizerId)
    .select('notificationsEnabled')
    .lean()
  if (!organizer) return errorResponse(res, 404, 'Organizer not found')

  return successResponse(res, 200, 'Settings fetched', {
    settings: {
      notificationsEnabled: organizer.notificationsEnabled ?? false,
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 5. TOGGLE NOTIFICATIONS
//    Screen: Settings — Notification toggle switch
//
//    PUT /api/organizer/profile/settings/notifications
//    Body: { notificationsEnabled: true|false }
// ═════════════════════════════════════════════════════════════
export const toggleNotifications = asyncHandler(async (req, res) => {
  const organizerId         = req.organizer.id
  const { notificationsEnabled } = req.body

  if (typeof notificationsEnabled !== 'boolean') {
    return errorResponse(res, 400, 'notificationsEnabled must be true or false')
  }

  await Organizer.findByIdAndUpdate(organizerId, {
    $set: { notificationsEnabled },
  })

  return successResponse(res, 200, `Notifications ${notificationsEnabled ? 'enabled' : 'disabled'}`, {
    notificationsEnabled,
  })
})

// ═════════════════════════════════════════════════════════════
// 6. GET PRIVACY POLICY
//    Screen: Privacy Policy — static content
//    No auth required
//
//    GET /api/organizer/profile/privacy-policy
// ═════════════════════════════════════════════════════════════
export const getPrivacyPolicy = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'Privacy policy fetched', {
    privacyPolicy: {
      title      : 'Privacy Policy',
      lastUpdated: '2026-01-01',
      sections: [
        {
          heading: '1. Information We Collect',
          content: 'MeetNex are a premium event and professional networking platform designed to connect ambitious professionals through curated experiences. We value your trust and are committed to protecting your privacy and personal information.\n\nThis Privacy Policy explains how we collect, use, store, and protect your information when you use the MeetNex application, website, and related services.',
          subSections: [
            { heading: '1.1 Personal Information', points: ['Full name', 'Email address', 'Phone number', 'Profile photo', 'Professional details (role, company, interests)'] },
            { heading: '1.2 Event & Usage Information', points: ['Events you view, RSVP to, or attend', 'Connections and interactions within the platform', 'Messages sent through MeetNex', 'Feedback and reviews'] },
            { heading: '1.3 Payment Information', points: ['Payment method details (processed securely by third-party payment providers)', 'Transaction history', 'MeetNex does not store sensitive payment data such as full card numbers or CVV codes.'] },
            { heading: '1.4 Technical Information', points: ['Device information', 'IP address', 'Browser type', 'App usage data and analytics'] },
          ],
        },
        {
          heading: '2. How We Use Your Information',
          content: 'We use your information to:',
          points: ['Create and manage your account', 'Recommend relevant events and connections', 'Enable event participation and networking', 'Process payments and transactions', 'Communicate updates, reminders, and notifications', 'Improve our platform and user experience'],
        },
        {
          heading: '3. Sharing Your Information',
          content: 'We do not sell your personal information. We may share it with trusted service providers to operate our platform, comply with legal obligations, or protect rights and safety.',
        },
        {
          heading: '4. Data Security',
          content: 'We use industry-standard encryption and security practices to protect your data. However, no method of transmission over the Internet is 100% secure.',
        },
        {
          heading: '5. Your Rights',
          content: 'You have the right to access, update, or delete your personal information. Contact us at privacy@meetnex.com for any requests.',
        },
        {
          heading: '6. Contact Us',
          content: 'For questions about this Privacy Policy, contact us at: privacy@meetnex.com',
        },
      ],
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 7. DELETE ACCOUNT
//    Screen: Settings → Delete Account
//
//    DELETE /api/organizer/profile
//    Body: { password } — requires password confirmation
// ═════════════════════════════════════════════════════════════
export const deleteAccount = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { password } = req.body

  if (!password) return errorResponse(res, 400, 'Password confirmation required')

  const organizer = await Organizer.findById(organizerId).select('+password')
  if (!organizer) return errorResponse(res, 404, 'Organizer not found')

  const isMatch = await bcrypt.compare(password, organizer.password)
  if (!isMatch) return errorResponse(res, 400, 'Incorrect password')

  // Soft delete — keeps data for reporting
  await Organizer.findByIdAndUpdate(organizerId, {
    $set: {
      isDeleted : true,
      deletedAt : new Date(),
      email     : `deleted_${organizerId}_${organizer.email}`,
    },
  })

  return successResponse(res, 200, 'Account deleted successfully')
})

// ═════════════════════════════════════════════════════════════
// 8. LOGOUT
//    Screen: Home dropdown → Log Out
//
//    POST /api/organizer/profile/logout
// ═════════════════════════════════════════════════════════════
export const logout = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id

  // Clear refresh token
  await Organizer.findByIdAndUpdate(organizerId, {
    $set: { refreshToken: null, fcmToken: null },
  })

  return successResponse(res, 200, 'Logged out successfully')
})
