// 

import Community        from '../../user/models/Community.model.js'
import CommunityMessage from '../../user/models/CommunityMessage.model.js'
import User             from '../../user/models/User.model.js'
import Event            from '../models/Event.model.js'
import Registration     from '../../user/models/Registration.model.js'
import { getIO }        from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler     from '../../utils/asyncHandler.js'
import { uploadImageToS3, uploadAudioToS3 } from '../../config/s3.js'
import mongoose from 'mongoose'
import { escapeRegex } from '../../utils/regex.js'

// ─────────────────────────────────────────────────────────────
// HELPER: format community card for list screen
// ─────────────────────────────────────────────────────────────
const formatCard = (c) => ({
  id          : c._id,
  title       : c.title,
  subtitle    : c.subtitle    || null,
  description : c.description || null,
  avatar      : c.avatar      || null,
  memberCount : c.memberCount || c.members?.length || 0,
  messageCount: c.messageCount || 0,
  linkedEvent : c.linkedEvent  || null,
  lastMessage : c.lastMessage?.text
    ? { text: c.lastMessage.text, createdAt: c.lastMessage.createdAt }
    : null,
  createdAt: c.createdAt,
})

// ─────────────────────────────────────────────────────────────
// HELPER: format message for chat screen
// ─────────────────────────────────────────────────────────────
const formatMessage = (m) => ({
  id         : m._id,
  messageType: m.messageType || 'text',
  sender: {
    id          : m.sender?._id  || m.sender,
    name        : m.sender?.name || null,
    profileImage: m.sender?.profileImage || null,
  },
  text      : m.text       || null,
  attachment: m.attachment?.url ? {
    url     : m.attachment.url,
    filename: m.attachment.filename || null,
    mimeType: m.attachment.mimeType || null,
    size    : m.attachment.size     || null,
    duration: m.attachment.duration || null,
  } : null,
  readBy   : m.readBy?.length || 0,
  isDeleted: m.isDeleted,
  createdAt: m.createdAt,
})

// ─────────────────────────────────────────────────────────────
// HELPER: format user row for member list
// ─────────────────────────────────────────────────────────────
const formatUser = (u) => ({
  id          : u._id,
  name        : u.name,
  email       : u.email,
  profileImage: u.profileImage || null,
  subtitle    : u.designation && u.company
    ? `${u.designation} at ${u.company}`
    : u.designation || u.company || u.email,
})

// ═════════════════════════════════════════════════════════════
// 1. SEARCH USERS — BEFORE COMMUNITY IS CREATED
//    ────────────────────────────────────────────
//    THE FIX: This endpoint requires NO communityId.
//    Called when organizer taps "Add Member" on the
//    Create Community screen (before Publish is tapped).
//    Frontend holds selected IDs in local state.
//    On Publish → POST /community with memberIds included.
//
//    GET /api/organizer/community/members/search
//    ?search=jenny&page=1&limit=20&excludeIds=id1,id2
// ═════════════════════════════════════════════════════════════
export const searchUsersBeforeCreate = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { search, page = 1, limit = 20, excludeIds } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  // ── Build exclusion list ──────────────────────────────────
  // excludeIds = comma-separated IDs already selected by organizer
  // so they disappear from list after being tapped
  const excludeList = excludeIds
    ? excludeIds.split(',').filter(Boolean)
    : []

  // ── Query ALL users on the platform ──────────────────────
  const userQuery = {
    isDeleted: { $ne: true },
    isBlocked: { $ne: true },
  }

  if (excludeList.length > 0) {
    userQuery._id = { $nin: excludeList }
  }

  // Search bar — filter by name or email
  if (search?.trim()) {
    userQuery.$or = [
      { name : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { email: { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }

  const [users, total] = await Promise.all([
    User.find(userQuery)
      .select('name email profileImage designation company')
      .sort({ name: 1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    User.countDocuments(userQuery),
  ])

  return successResponse(res, 200, 'Users fetched', {
    users: users.map(formatUser),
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
// 2. GET ALL COMMUNITIES (list screen)
//    GET /api/organizer/community?page=1&limit=10&search=
// ═════════════════════════════════════════════════════════════
export const getMyCommunities = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { page = 1, limit = 10, search } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const filter = { createdBy: organizerId, isActive: true }
  if (search?.trim()) {
    filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' }
  }

  const [communities, total] = await Promise.all([
    Community.find(filter)
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Community.countDocuments(filter),
  ])

  return successResponse(res, 200, 'Communities fetched', {
    communities: communities.map(formatCard),
    pagination : {
      total,
      page      : Number(page),
      limit     : Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore   : Number(page) * Number(limit) < total,
    },
  })
})


// ═════════════════════════════════════════════════════════════
// GET ALL MEMBERS IN A PARTICULAR COMMUNITY (Paginated)
// ═════════════════════════════════════════════════════════════
export const getCommunityMembers = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { page = 1, limit = 20, search } = req.query

  const skip = (Number(page) - 1) * Number(limit)

  // ── Validate community ────────────────────────────────────
  const community = await Community.findOne({
    _id      : communityId,
    createdBy: organizerId,
    isActive : true,
  })
  if (!community) {
    return errorResponse(res, 404, 'Community not found or access denied')
  }

  // ── Get member IDs ────────────────────────────────────────
  const memberIds = community.members.map((m) => m.user)

  if (memberIds.length === 0) {
    return successResponse(res, 200, 'No members found', {
      users: [],
      pagination: {
        total: 0,
        page: Number(page),
        limit: Number(limit),
        totalPages: 0,
        hasMore: false,
      },
    })
  }

  // ── Build query ───────────────────────────────────────────
  const userQuery = {
    _id      : { $in: memberIds },
    isDeleted: { $ne: true },
    isBlocked: { $ne: true },
  }

  if (search?.trim()) {
    userQuery.$or = [
      { name : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { email: { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }

  // ── Fetch users with pagination ───────────────────────────
  const [users, total] = await Promise.all([
    User.find(userQuery)
      .select('name email profileImage designation company')
      .sort({ name: 1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    User.countDocuments(userQuery),
  ])

  return successResponse(res, 200, 'Community members fetched', {
    users: users.map(formatUser),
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
// 3. CREATE COMMUNITY WITH MEMBERS (Publish button)
//    ──────────────────────────────────────────────
//    THE FIX: memberIds are collected BEFORE this call
//    from Step 1 (searchUsersBeforeCreate).
//    Frontend holds selected IDs in local state, then
//    sends them all here when Publish is tapped.
//    Community + members created in ONE single API call.
//
//    POST /api/organizer/community
//    Form-data: title*, subtitle?, description?,
//               memberIds (JSON array)?, eventId?,
//               addAllAttendees?, avatar (file)?
// ═════════════════════════════════════════════════════════════
// export const createCommunity = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const { title, subtitle, description, memberIds, eventId, addAllAttendees } = req.body

//   if (!title?.trim())               return errorResponse(res, 400, 'Community title is required')
//   if (title.trim().length > 100)    return errorResponse(res, 400, 'Title too long (max 100 chars)')

//   // ── Parse memberIds from form-data ────────────────────────
//   // Can be: JSON string "[\"id1\",\"id2\"]" or array
//   let parsedIds = []
//   if (memberIds) {
//     try {
//       parsedIds = typeof memberIds === 'string'
//         ? JSON.parse(memberIds)
//         : memberIds
//       if (!Array.isArray(parsedIds)) parsedIds = [parsedIds]
//     } catch {
//       parsedIds = Array.isArray(memberIds) ? memberIds : [memberIds]
//     }
//   }

//   // ── Add all event attendees if requested ──────────────────
//   if (eventId && addAllAttendees === 'true') {
//     const event = await Event.findOne({ _id: eventId, organizer: organizerId })
//     if (!event) return errorResponse(res, 404, 'Event not found')

//     const regs = await Registration.find({
//       event        : eventId,
//       status       : 'confirmed',
//       paymentStatus: { $in: ['completed', 'not_required'] },
//     }).select('user').lean()

//     parsedIds = [...new Set([...parsedIds, ...regs.map((r) => r.user.toString())])]
//   }

//   // ── Remove duplicates + validate users exist ──────────────
//   const uniqueIds = [...new Set(parsedIds.filter(Boolean))]

//   let validUsers = []
//   if (uniqueIds.length > 0) {
//     validUsers = await User.find({
//       _id      : { $in: uniqueIds },
//       isDeleted: { $ne: true },
//     }).select('_id').lean()
//   }

//   const validMemberIds = validUsers.map((u) => u._id.toString())

//   // ── Upload avatar ─────────────────────────────────────────
//   let avatarUrl = null
//   if (req.file) {
//     const uploaded = await uploadImageToS3(req.file, { folder: 'community/avatars' })
//     avatarUrl = uploaded.url
//   }

//   // ── Build members array ───────────────────────────────────
//   const members = validMemberIds.map((id) => ({
//     user    : id,
//     role    : 'member',
//     joinedAt: new Date(),
//   }))

//   const community = await Community.create({
//     title      : title.trim(),
//     subtitle   : subtitle?.trim()    || null,
//     // description: description?.trim() || null,
//     avatar     : avatarUrl,
//     createdBy  : organizerId,
//     linkedEvent: eventId || null,
//     members,
//     memberCount: members.length,
//   })

//   // ── Notify added members via Socket.IO ────────────────────
//   try {
//     const io = getIO()
//     validMemberIds.forEach((memberId) => {
//       io.to(`user:${memberId}`).emit('added_to_community', {
//         communityId: community._id,
//         title      : community.title,
//         addedBy    : organizerId,
//       })
//     })
//   } catch { /* Socket not critical */ }

//   const populated = await Community.findById(community._id).lean()

//   return successResponse(res, 201, 'Community created successfully', {
//     community: formatCard(populated),
//   })
// })


export const createCommunity = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id

  let { title, subtitle, description, memberIds = [] } = req.body

  /* ───────── VALIDATION ───────── */
  if (!title?.trim()) {
    return errorResponse(res, 400, 'Community title is required')
  }

  /* ───────── FIX memberIds (FORM-DATA SAFE) ───────── */
  if (typeof memberIds === 'string') {
    // case 1: JSON string
    if (memberIds.startsWith('[')) {
      try {
        memberIds = JSON.parse(memberIds)
      } catch {
        return errorResponse(res, 400, 'Invalid memberIds format')
      }
    } else {
      // case 2: single id
      memberIds = [memberIds]
    }
  }

  // case 3: ensure array
  if (!Array.isArray(memberIds)) {
    memberIds = [memberIds]
  }

  /* ───────── VALIDATE OBJECT IDS ───────── */
  memberIds = memberIds.filter(id => mongoose.Types.ObjectId.isValid(id))

  /* ───────── BUILD MEMBERS ARRAY ───────── */
  const members = []

  // ✅ ADD ORGANIZER (CRITICAL)
  members.push({
    user: organizerId,
    model: 'Organizer',
    role: 'admin',
    joinedAt: new Date(),
  })

  // ✅ ADD USERS
  if (memberIds.length > 0) {
    const users = await User.find({ _id: { $in: memberIds } }).select('_id')

    users.forEach(user => {
      members.push({
        user: user._id,
        model: 'User',
        role: 'member',
        joinedAt: new Date(),
      })
    })
  }

  /* ───────── REMOVE DUPLICATES ───────── */
  const uniqueMembers = []
  const seen = new Set()

  for (const m of members) {
    const key = `${m.user.toString()}-${m.model}`
    if (!seen.has(key)) {
      seen.add(key)
      uniqueMembers.push(m)
    }
  }

  /* ───────── HANDLE AVATAR (if uploaded) ───────── */
  let avatar = null
  if (req.file) {
    avatar = req.file.location || req.file.path || null
  }

  /* ───────── CREATE COMMUNITY ───────── */
  const community = await Community.create({
    title: title.trim(),
    subtitle: subtitle?.trim() || null,
    description: description || null,
    avatar,
    members: uniqueMembers,
    createdBy: organizerId,
    createdByModel: 'Organizer',
  })

  /* ───────── RESPONSE ───────── */
  return successResponse(res, 201, 'Community created successfully', {
    community: {
      id: community._id,
      title: community.title,
      subtitle: community.subtitle,
      description: community.description,
      avatar: community.avatar,
      memberCount: community.members.length,
      createdAt: community.createdAt,
    },
  })
})


// ═════════════════════════════════════════════════════════════
// 4. GET COMMUNITY DETAIL
//    GET /api/organizer/community/:communityId
// ═════════════════════════════════════════════════════════════
export const getCommunityDetail = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params

  const community = await Community.findOne({
    _id     : communityId,
    createdBy: organizerId,
    isActive : true,
  })
    .populate('members.user', 'name email profileImage designation company')
    .lean()

  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  return successResponse(res, 200, 'Community fetched', {
    community: {
      ...formatCard(community),
      members: community.members.map((m) => ({
        id          : m.user?._id,
        name        : m.user?.name,
        email       : m.user?.email        || null,
        profileImage: m.user?.profileImage || null,
        designation : m.user?.designation  || null,
        company     : m.user?.company      || null,
        role        : m.role,
        joinedAt    : m.joinedAt,
      })),
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 5. UPDATE COMMUNITY
//    PUT /api/organizer/community/:communityId
// ═════════════════════════════════════════════════════════════
export const updateCommunity = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { title, subtitle, description } = req.body

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const update = {}
  if (title?.trim())             update.title       = title.trim()
  if (subtitle !== undefined)    update.subtitle    = subtitle?.trim()    || null
  if (description !== undefined) update.description = description?.trim() || null

  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, { folder: 'community/avatars' })
    update.avatar  = uploaded.url
  }

  const updated = await Community.findByIdAndUpdate(
    communityId, { $set: update }, { new: true }
  ).lean()

  try {
    getIO().to(`community:${communityId}`).emit('community_updated', {
      communityId, title: updated.title, avatar: updated.avatar,
    })
  } catch {}

  return successResponse(res, 200, 'Community updated', { community: formatCard(updated) })
})

// ═════════════════════════════════════════════════════════════
// 6. DELETE COMMUNITY
//    DELETE /api/organizer/community/:communityId
// ═════════════════════════════════════════════════════════════
export const deleteCommunity = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  await Community.findByIdAndUpdate(communityId, { $set: { isActive: false } })

  try {
    getIO().to(`community:${communityId}`).emit('community_deleted', {
      communityId, title: community.title,
    })
  } catch {}

  return successResponse(res, 200, 'Community deleted successfully')
})

// ═════════════════════════════════════════════════════════════
// 7. GET MEMBERS TO ADD — FOR EXISTING COMMUNITY
//    ─────────────────────────────────────────────
//    THE FIX: Shows ALL users on the platform
//    Excludes only people already IN the community
//
//    GET /api/organizer/community/:communityId/add-members
//    ?search=&page=1&limit=20&excludeIds=id1,id2
// ═════════════════════════════════════════════════════════════
export const getMembersToAdd = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { search, page = 1, limit = 20, excludeIds } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  // ── Exclude: already in community + additionally selected ─
  const alreadyInCommunity = community.members.map((m) => m.user.toString())
  const additionalExcludes = excludeIds
    ? excludeIds.split(',').filter(Boolean)
    : []

  const excludeList = [...new Set([...alreadyInCommunity, ...additionalExcludes])]

  // ── Query ALL users on the platform ──────────────────────
  const userQuery = {
    _id      : { $nin: excludeList },
    isDeleted: { $ne: true },
    isBlocked: { $ne: true },
  }

  // Search by name or email
  if (search?.trim()) {
    userQuery.$or = [
      { name : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { email: { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }

  const [users, total] = await Promise.all([
    User.find(userQuery)
      .select('name email profileImage designation company')
      .sort({ name: 1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    User.countDocuments(userQuery),
  ])

  return successResponse(res, 200, 'Users fetched', {
    users: users.map(formatUser),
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
// 8. ADD MEMBERS TO EXISTING COMMUNITY
//    POST /api/organizer/community/:communityId/members
//    Body: { memberIds: ["id1","id2"] }
//       OR { addAllAttendees: true, eventId: "xxx" }
// ═════════════════════════════════════════════════════════════
export const addMembers = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { memberIds, addAllAttendees, eventId } = req.body

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  let idsToAdd = []

  if (addAllAttendees && eventId) {
    const event = await Event.findOne({ _id: eventId, organizer: organizerId })
    if (!event) return errorResponse(res, 404, 'Event not found')

    const regs = await Registration.find({
      event        : eventId,
      status       : 'confirmed',
      paymentStatus: { $in: ['completed', 'not_required'] },
    }).select('user').lean()

    idsToAdd = regs.map((r) => r.user.toString())
  } else if (Array.isArray(memberIds) && memberIds.length > 0) {
    idsToAdd = memberIds
  } else {
    return errorResponse(res, 400, 'Provide memberIds array OR { addAllAttendees: true, eventId }')
  }

  const existingIds  = new Set(community.members.map((m) => m.user.toString()))
  const newMemberIds = [...new Set(idsToAdd)].filter((id) => !existingIds.has(id.toString()))

  if (newMemberIds.length === 0) {
    return errorResponse(res, 400, 'All selected users are already members')
  }

  // Validate users exist
  const validUsers = await User.find({
    _id: { $in: newMemberIds }, isDeleted: { $ne: true },
  }).select('_id').lean()

  const validIds = validUsers.map((u) => u._id.toString())

  await Community.findByIdAndUpdate(communityId, {
    $push: {
      members: {
        $each: validIds.map((id) => ({
          user: id, role: 'member', joinedAt: new Date(),
        })),
      },
    },
    $inc: { memberCount: validIds.length },
  })

  try {
    const io = getIO()
    validIds.forEach((memberId) => {
      io.to(`user:${memberId}`).emit('added_to_community', {
        communityId, title: community.title, addedBy: organizerId,
      })
    })
    io.to(`community:${communityId}`).emit('members_added', {
      communityId, newMemberIds: validIds, addedBy: organizerId,
    })
  } catch {}

  return successResponse(res, 200, `${validIds.length} member(s) added successfully`, {
    communityId,
    addedCount : validIds.length,
    memberCount: community.memberCount + validIds.length,
  })
})

// ═════════════════════════════════════════════════════════════
// 9. REMOVE MEMBER
//    DELETE /api/organizer/community/:communityId/members/:memberId
// ═════════════════════════════════════════════════════════════
export const removeMember = asyncHandler(async (req, res) => {
  const organizerId               = req.organizer.id
  const { communityId, memberId } = req.params

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  await Community.findByIdAndUpdate(communityId, {
    $pull: { members: { user: memberId } },
    $inc : { memberCount: -1 },
  })

  try {
    const io = getIO()
    io.to(`community:${communityId}`).emit('member_removed', {
      communityId, memberId, removedBy: organizerId,
    })
    io.to(`user:${memberId}`).emit('removed_from_community', {
      communityId, title: community.title,
    })
  } catch {}

  return successResponse(res, 200, 'Member removed successfully')
})

// ═════════════════════════════════════════════════════════════
// 10. GET MESSAGES (paginated)
//    GET /api/organizer/community/:communityId/messages?page=1&limit=30
// ═════════════════════════════════════════════════════════════
export const getMessages = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { page = 1, limit = 30 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const [messages, total] = await Promise.all([
    CommunityMessage.find({ communityId, isDeleted: false })
      .populate('sender', 'name profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    CommunityMessage.countDocuments({ communityId, isDeleted: false }),
  ])

  return successResponse(res, 200, 'Messages fetched', {
    messages  : messages.reverse().map(formatMessage),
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
// 11. SEND TEXT MESSAGE
//    POST /api/organizer/community/:communityId/messages
//    Body: { text }
// ═════════════════════════════════════════════════════════════
export const sendMessage = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params
  const { text }        = req.body

  if (!text?.trim())             return errorResponse(res, 400, 'Message text is required')
  if (text.trim().length > 2000) return errorResponse(res, 400, 'Message too long (max 2000 characters)')

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const message = await CommunityMessage.create({
    communityId,
    sender     : organizerId,
    messageType: 'text',
    text       : text.trim(),
    readBy     : [organizerId],
  })

  const populated = await CommunityMessage.findById(message._id)
    .populate('sender', 'name profileImage').lean()

  await Community.findByIdAndUpdate(communityId, {
    $inc: { messageCount: 1 },
    $set: {
      lastMessage: {
        text: text.trim().slice(0, 100), sender: organizerId, createdAt: message.createdAt,
      },
    },
  })

  const payload = formatMessage(populated)

  try {
    getIO().to(`community:${communityId}`).emit('new_community_message', { communityId, message: payload })
  } catch {}

  return successResponse(res, 201, 'Message sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 12. SEND IMAGE MESSAGE
//    POST /api/organizer/community/:communityId/messages/image
//    Form-data: image [FILE] + caption? (text)
// ═════════════════════════════════════════════════════════════
export const sendImageMessage = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params

  if (!req.file) return errorResponse(res, 400, 'Image file is required')

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const uploaded = await uploadImageToS3(req.file, { folder: `community/${communityId}/images` })

  const message = await CommunityMessage.create({
    communityId,
    sender     : organizerId,
    messageType: 'image',
    text       : req.body?.caption?.trim() || null,
    attachment : {
      url     : uploaded.url,
      key     : uploaded.key  || null,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size    : req.file.size,
    },
    readBy: [organizerId],
  })

  const populated = await CommunityMessage.findById(message._id)
    .populate('sender', 'name profileImage').lean()

  await Community.findByIdAndUpdate(communityId, {
    $inc: { messageCount: 1 },
    $set: { lastMessage: { text: '📷 Image', sender: organizerId, createdAt: message.createdAt } },
  })

  const payload = formatMessage(populated)

  try {
    getIO().to(`community:${communityId}`).emit('new_community_message', { communityId, message: payload })
  } catch {}

  return successResponse(res, 201, 'Image sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 13. SEND AUDIO MESSAGE
//    POST /api/organizer/community/:communityId/messages/audio
//    Form-data: audio [FILE] + duration? (seconds)
// ═════════════════════════════════════════════════════════════
export const sendAudioMessage = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params

  if (!req.file) return errorResponse(res, 400, 'Audio file is required')

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const uploaded = await uploadAudioToS3(req.file, { folder: `community/${communityId}/audio` })

  const message = await CommunityMessage.create({
    communityId,
    sender     : organizerId,
    messageType: 'audio',
    text       : null,
    attachment : {
      url     : uploaded.url,
      key     : uploaded.key  || null,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size    : req.file.size,
      duration: req.body?.duration ? Number(req.body.duration) : null,
    },
    readBy: [organizerId],
  })

  const populated = await CommunityMessage.findById(message._id)
    .populate('sender', 'name profileImage').lean()

  await Community.findByIdAndUpdate(communityId, {
    $inc: { messageCount: 1 },
    $set: { lastMessage: { text: '🎵 Audio', sender: organizerId, createdAt: message.createdAt } },
  })

  const payload = formatMessage(populated)

  try {
    getIO().to(`community:${communityId}`).emit('new_community_message', { communityId, message: payload })
  } catch {}

  return successResponse(res, 201, 'Audio sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 14. DELETE MESSAGE (organizer can delete any message)
//    DELETE /api/organizer/community/:communityId/messages/:messageId
// ═════════════════════════════════════════════════════════════
export const deleteMessage = asyncHandler(async (req, res) => {
  const organizerId                = req.organizer.id
  const { communityId, messageId } = req.params

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  })
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const message = await CommunityMessage.findOne({ _id: messageId, communityId })
  if (!message) return errorResponse(res, 404, 'Message not found')

  message.isDeleted = true
  await message.save()

  try {
    getIO().to(`community:${communityId}`).emit('message_deleted', { communityId, messageId })
  } catch {}

  return successResponse(res, 200, 'Message deleted')
})

// ═════════════════════════════════════════════════════════════
// 15. GET COMMUNITY STATS
//    GET /api/organizer/community/:communityId/stats
// ═════════════════════════════════════════════════════════════
export const getCommunityStats = asyncHandler(async (req, res) => {
  const organizerId     = req.organizer.id
  const { communityId } = req.params

  const community = await Community.findOne({
    _id: communityId, createdBy: organizerId, isActive: true,
  }).lean()
  if (!community) return errorResponse(res, 404, 'Community not found or access denied')

  const [totalMessages, imagesCount, audioCount] = await Promise.all([
    CommunityMessage.countDocuments({ communityId, isDeleted: false }),
    CommunityMessage.countDocuments({ communityId, messageType: 'image', isDeleted: false }),
    CommunityMessage.countDocuments({ communityId, messageType: 'audio', isDeleted: false }),
  ])

  return successResponse(res, 200, 'Community stats fetched', {
    communityId,
    title      : community.title,
    memberCount: community.memberCount,
    stats: {
      totalMessages,
      textMessages: totalMessages - imagesCount - audioCount,
      imagesCount,
      audioCount,
    },
    createdAt: community.createdAt,
  })
})
