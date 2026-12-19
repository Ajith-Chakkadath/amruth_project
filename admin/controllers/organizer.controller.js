import Organizer  from '../../organizer/models/Organizer.model.js'
import Event      from '../../organizer/models/Event.model.js'
import Payment    from '../../user/models/Payment.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import mongoose from "mongoose";
import { escapeRegex } from '../../utils/regex.js'
// ─────────────────────────────────────────────────────────────
// HELPER
// ─────────────────────────────────────────────────────────────
const formatOrgRow = async (org) => {
  const [eventCount, revenueResult] = await Promise.all([
    Event.countDocuments({ organizer: org._id, status: { $in: ['published', 'completed'] } }),
    Payment.aggregate([
  {
    $match: {
      organizerId: new mongoose.Types.ObjectId(org._id),
      paymentStatus: "completed",
    },
  },
  {
    $group: {
      _id: null,
      revenue: { $sum: "$total" },
    },
  },
])
  ])
  return {
    id          : org._id,
    name        : org.name,
    email       : org.email,
    profileImage: org.profileImage    || null,
    organizationName: org.organizationName || null,
    status      : org.isBlocked ? 'Block' : 'Active',
    isBlocked   : org.isBlocked || false,
    events      : eventCount,
    revenue     : revenueResult[0]?.total || 0,
    revenueAmt  : `$${(revenueResult[0]?.total || 0).toFixed(2)}`,
    createdAt   : org.createdAt,
  }
}

// ═════════════════════════════════════════════════════════════
// 1. GET ALL ORGANIZERS
//    Screen: Organizer Management — table with search/filter
//
//    GET /api/admin/organizers?search=&status=all|active|blocked&page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const getOrganizers = asyncHandler(async (req, res) => {
  const { search, status = 'all', page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const query = { isDeleted: { $ne: true } }

  if (search?.trim()) {
    query.$or = [
      { name            : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { email           : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { organizationName: { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }

  if (status === 'active')  query.isBlocked = { $ne: true }
  if (status === 'blocked') query.isBlocked = true

  const [organizers, total] = await Promise.all([
    Organizer.find(query)
      .select('name email profileImage organizationName isBlocked createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Organizer.countDocuments(query),
  ])

  const formatted = await Promise.all(organizers.map(formatOrgRow))

  return successResponse(res, 200, 'Organizers fetched', {
    organizers: formatted,
    pagination: {
      total,
      page      : Number(page),
      limit     : Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore   : Number(page) * Number(limit) < total,
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 2. GET ORGANIZER DETAIL
//    GET /api/admin/organizers/:organizerId
// ═════════════════════════════════════════════════════════════
export const getOrganizerDetail = asyncHandler(async (req, res) => {
  const org = await Organizer.findById(req.params.organizerId)
    .select('-password -refreshToken')
    .lean()
  if (!org) return errorResponse(res, 404, 'Organizer not found')

  const row = await formatOrgRow(org)
  return successResponse(res, 200, 'Organizer detail fetched', { organizer: row })
})

// ═════════════════════════════════════════════════════════════
// 3. BLOCK / UNBLOCK ORGANIZER
//    PATCH /api/admin/organizers/:organizerId/block
//    Body: { action: 'block' | 'unblock' }
// ═════════════════════════════════════════════════════════════
export const blockUnblockOrganizer = asyncHandler(async (req, res) => {
  const org = await Organizer.findById(req.params.organizerId)

  if (!org) {
    return errorResponse(res, 404, "Organizer not found")
  }

  // 🔁 TOGGLE REAL FIELD
  org.isBlocked = !org.isBlocked
  await org.save()

  return successResponse(
    res,
    200,
    `Organizer ${org.isBlocked ? "blocked" : "unblocked"} successfully`,
    {
      id: org._id,
      name: org.name,
      status: org.isBlocked ? "Blocked" : "Active",
      isBlocked: org.isBlocked,
    }
  )
})

// ═════════════════════════════════════════════════════════════
// 4. DELETE ORGANIZER
//    DELETE /api/admin/organizers/:organizerId
// ═════════════════════════════════════════════════════════════
export const deleteOrganizer = asyncHandler(async (req, res) => {
  const org = await Organizer.findByIdAndUpdate(req.params.organizerId, {
    $set: { isDeleted: true, deletedAt: new Date() },
  })
  if (!org) return errorResponse(res, 404, 'Organizer not found')
  return successResponse(res, 200, 'Organizer deleted successfully')
})
