import mongoose    from 'mongoose'
import User        from '../models/User.model.js'
import Connection  from '../models/Connection.model.js'
import Registration from '../models/Registration.model.js'
import Event       from '../../organizer/models/Event.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
// import Notification from '../models/Notification.model.js'

// ─────────────────────────────────────────────────────────────
// HELPER: get connection status between two users
// Returns: null | "pending_sent" | "pending_received" | "accepted"
// ─────────────────────────────────────────────────────────────
const getConnectionStatus = async (userId, targetId) => {
  const conn = await Connection.findOne({
    $or: [
      { sender: userId,   receiver: targetId },
      { sender: targetId, receiver: userId   },
    ],
  }).lean()

  if (!conn) return null
  if (conn.status === 'accepted')  return 'accepted'
  if (conn.status === 'pending') {
    return conn.sender.toString() === userId.toString()
      ? 'pending_sent'
      : 'pending_received'
  }
  return conn.status
}

// ─────────────────────────────────────────────────────────────
// HELPER: format user card for network lists
// ─────────────────────────────────────────────────────────────
const formatUserCard = (user, connectionStatus = null, connectionId = null) => ({
  id              : user._id,
  name            : user.name,
  // "Ethical Hacker" / "CEO at TechVentures" shown on card
  designation     : user.designation  || null,
  company         : user.company      || null,
  subtitle        : user.designation && user.company
    ? `${user.designation} at ${user.company}`
    : user.designation || user.company || null,
  profileImage    : user.profileImage || null,
  interests       : user.interests    || [],
  connectionStatus,                          // null | pending_sent | pending_received | accepted
  connectionId,                              // for Accept/Decline actions
})

// ═════════════════════════════════════════════════════════════
// 1. GET SUGGESTED CONNECTIONS
//    Screen: Networks → Suggested tab
//    Shows: users with Connect button
//    Logic: users NOT already connected, filtered by shared
//           interests or events attended
//
//    GET /api/user/network/suggested
//    ?page=1&limit=10
// ═════════════════════════════════════════════════════════════
export const getSuggestedConnections = asyncHandler(async (req, res) => {
  const userId            = req.user.id
  const { page = 1, limit = 10 } = req.query
  const skip              = (Number(page) - 1) * Number(limit)

  // Get IDs already connected or pending
  const existingConnections = await Connection.find({
    $or   : [{ sender: userId }, { receiver: userId }],
    status: { $in: ['pending', 'accepted'] },
  }).select('sender receiver').lean()

  const excludeIds = new Set([userId])
  existingConnections.forEach((c) => {
    excludeIds.add(c.sender.toString())
    excludeIds.add(c.receiver.toString())
  })
  
  const currentUser = await User.findById(userId).select('interests').lean()

  // Suggest users with matching interests first
  const query = {
    _id      : { $nin: Array.from(excludeIds) },
    isActive : { $ne: false },
    isDeleted: { $ne: true  },
  }

  const [users, total] = await Promise.all([
    User.find(query)
      .select('name designation company profileImage interests')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    User.countDocuments(query),
  ])

  return successResponse(res, 200, 'Suggested connections fetched', {
    users: users.map((u) => formatUserCard(u, null, null)),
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
// 2. GET CONNECTION REQUESTS
//    Screen: Networks → Requests tab
//    Shows: incoming requests with Accept / Decline buttons
//
//    GET /api/user/network/requests
//    ?page=1&limit=10
// ═════════════════════════════════════════════════════════════
export const getConnectionRequests = asyncHandler(async (req, res) => {
  const userId            = req.user.id
  const { page = 1, limit = 10 } = req.query
  const skip              = (Number(page) - 1) * Number(limit)

  const [requests, total] = await Promise.all([
    Connection.find({ receiver: userId, status: 'pending' })
      .populate('sender', 'name designation company profileImage interests')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Connection.countDocuments({ receiver: userId, status: 'pending' }),
  ])

  return successResponse(res, 200, 'Connection requests fetched', {
    requests: requests.map((r) => ({
      connectionId: r._id,
      requestedAt : r.createdAt,
      user        : formatUserCard(r.sender, 'pending_received', r._id),
    })),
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
// 3. GET MY CONNECTIONS
//    Screen: My Connections list
//    Shows: accepted connections
//
//    GET /api/user/network/connections
//    ?page=1&limit=10&search=keyword
// ═════════════════════════════════════════════════════════════
export const getMyConnections = asyncHandler(async (req, res) => {
  const userId            = req.user.id
  const { page = 1, limit = 10, search } = req.query
  const skip              = (Number(page) - 1) * Number(limit)

  const [connections, total] = await Promise.all([
    Connection.find({
      $or   : [{ sender: userId }, { receiver: userId }],
      status: 'accepted',
    })
      .populate('sender',   'name designation company profileImage interests')
      .populate('receiver', 'name designation company profileImage interests')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Connection.countDocuments({
      $or   : [{ sender: userId }, { receiver: userId }],
      status: 'accepted',
    }),
  ])

  // Return the "other" user in each connection
  const formatted = connections
    .map((c) => {
      const other = c.sender._id.toString() === userId.toString()
        ? c.receiver
        : c.sender

      // Apply search filter
      if (search && !other.name.toLowerCase().includes(search.toLowerCase())) {
        return null
      }

      return {
        connectionId : c._id,
        connectedAt  : c.updatedAt,
        user         : formatUserCard(other, 'accepted', c._id),
      }
    })
    .filter(Boolean)

  return successResponse(res, 200, 'My connections fetched', {
    connections: formatted,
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
// 4. GET ATTENDEE LIST
//    Screen: Networking → Attendee List (for a specific event)
//    Shows: all confirmed attendees of an event
//
//    GET /api/user/network/attendees/:eventId
//    ?page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const getAttendeeList = asyncHandler(async (req, res) => {
  const userId            = req.user.id
  const eventId           = req.params.eventId
  const { page = 1, limit = 20 } = req.query
  const skip              = (Number(page) - 1) * Number(limit)

  if (!eventId.match(/^[0-9a-fA-F]{24}$/)) {
    return errorResponse(res, 400, 'Invalid event ID')
  }

  const event = await Event.findOne({ _id: eventId, status: 'published' })
    .select('title attendees')
    .lean()

  if (!event) return errorResponse(res, 404, 'Event not found')

  const attendeeUserIds = event.attendees?.map((a) => a.user) || []
  const total           = attendeeUserIds.length
  const paginatedIds    = attendeeUserIds.slice(skip, skip + Number(limit))

  const users = await User.find({
    _id      : { $in: paginatedIds },
    isDeleted: { $ne: true },
  })
    .select('name designation company profileImage interests')
    .lean()

  // Get connection status for each attendee
  const existingConns = await Connection.find({
    $or   : [{ sender: userId }, { receiver: userId }],
    status: { $in: ['pending', 'accepted'] },
  }).lean()

  const connMap = {}
  existingConns.forEach((c) => {
    const other = c.sender.toString() === userId.toString()
      ? c.receiver.toString()
      : c.sender.toString()
    const status = c.status === 'accepted'
      ? 'accepted'
      : c.sender.toString() === userId.toString()
        ? 'pending_sent'
        : 'pending_received'
    connMap[other] = { status, connectionId: c._id }
  })

  return successResponse(res, 200, 'Attendee list fetched', {
    event: { id: event._id, title: event.title },
    attendees: users.map((u) => {
      const conn = connMap[u._id.toString()]
      return formatUserCard(u, conn?.status || null, conn?.connectionId || null)
    }),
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
// 5. GET ATTENDEE / USER PROFILE
//    Screen: user profile (another user's profile)
//    Shows: name, designation, company, bio, interests,
//           Followed/Message buttons, Following/Followers/Attended,
//           Common event section
//
//    GET /api/user/network/profile/:userId
// ═════════════════════════════════════════════════════════════
export const getUserProfile = asyncHandler(async (req, res) => {
  const currentUserId = req.user.id
  const targetUserId  = req.params.userId

  if (!targetUserId.match(/^[0-9a-fA-F]{24}$/)) {
    return errorResponse(res, 400, 'Invalid user ID')
  }
  if (currentUserId === targetUserId) {
    return errorResponse(res, 400, 'Use /api/user/profile for your own profile')
  }

  const targetUser = await User.findOne({
    _id      : targetUserId,
    isDeleted: { $ne: true },
    isActive : { $ne: false },
  }).select('-password').lean()

  if (!targetUser) return errorResponse(res, 404, 'User not found')

  // Connection status between current user and target
  const connectionStatus = await getConnectionStatus(currentUserId, targetUserId)

  // Follower / Following counts
  const followersCount  = targetUser.followers?.length  || 0
  const followingCount  = targetUser.following?.length  || 0
  const isFollowing     = targetUser.followers?.some(
    (f) => f.toString() === currentUserId.toString()
  ) || false

  // Attended events count
  const attendedCount = await Registration.countDocuments({
    user  : targetUserId,
    status: 'confirmed',
  })

  // Common events — events both users attended
  const [currentUserEventIds, targetUserEventIds] = await Promise.all([
    Registration.distinct('event', { user: currentUserId, status: 'confirmed' }),
    Registration.distinct('event', { user: targetUserId,  status: 'confirmed' }),
  ])

  const currentSet = new Set(currentUserEventIds.map((id) => id.toString()))
  const commonIds  = targetUserEventIds.filter((id) => currentSet.has(id.toString()))

  const commonEvents = await Event.find({
    _id   : { $in: commonIds },
    status: 'published',
  })
    .select('title category startDate startTime eventType coverImage ticketTiers attendees')
    .limit(5)
    .lean()

  const formatPrice = (event) => {
    if (event.ticketType === 'free') return 'Free'
    if (!event.ticketTiers?.length)  return 'Free'
    const min = Math.min(...event.ticketTiers.map((t) => t.price))
    return `$${min}`
  }

  return successResponse(res, 200, 'User profile fetched', {
    id          : targetUser._id,
    name        : targetUser.name,
    designation : targetUser.designation || null,
    company     : targetUser.company     || null,
    bio         : targetUser.bio         || null,
    profileImage: targetUser.profileImage || null,
    interests   : targetUser.interests   || [],
    location    : targetUser.location    || null,

    // Buttons on profile screen
    connectionStatus,   // null | pending_sent | pending_received | accepted
    isFollowing,        // drives "Followed" / "Follow" button

    // Stats: 12 Following | 190 Followers | 07 Attended
    stats: {
      following : followingCount,
      followers : followersCount,
      attended  : attendedCount,
    },

    // Common event section at bottom of profile
    commonEvents: commonEvents.map((e) => ({
      id             : e._id,
      title          : e.title,
      category       : e.category,
      startDate      : e.startDate,
      startTime      : e.startTime,
      eventType      : e.eventType,
      coverImage     : e.coverImage || null,
      price          : formatPrice(e),
      attendeeCount  : e.attendees?.length || 0,
      attendeeAvatars: (e.attendees || []).slice(0, 3).map((a) => a.user),
    })),
  })
})

// ═════════════════════════════════════════════════════════════
// 6. SEND CONNECTION REQUEST
//    Screen: Suggested tab — "Connect" button
//
//    POST /api/user/network/connect/:userId
// ═════════════════════════════════════════════════════════════
export const sendConnectionRequest = asyncHandler(async (req, res) => {
  const senderId   = req.user.id
  const receiverId = req.params.userId

  if (senderId === receiverId) {
    return errorResponse(res, 400, 'You cannot connect with yourself')
  }

  if (!receiverId.match(/^[0-9a-fA-F]{24}$/)) {
    return errorResponse(res, 400, 'Invalid user ID')
  }

  const targetUser = await User.findById(receiverId).select('name')
  if (!targetUser) return errorResponse(res, 404, 'User not found')

  // Check existing connection
  const existing = await Connection.findOne({
    $or: [
      { sender: senderId,   receiver: receiverId },
      { sender: receiverId, receiver: senderId   },
    ],
  })

  if (existing) {
    if (existing.status === 'accepted') {
      return errorResponse(res, 400, 'You are already connected')
    }
    if (existing.status === 'pending') {
      return errorResponse(res, 400, 'Connection request already sent')
    }
    // Re-send if previously declined/withdrawn
    existing.status   = 'pending'
    existing.sender   = senderId
    existing.receiver = receiverId
    await existing.save()
    return successResponse(res, 200, 'Connection request sent', {
      connectionId: existing._id,
      status      : 'pending_sent',
    })
  }

  const connection = await Connection.create({
    sender  : senderId,
    receiver: receiverId,
    status  : 'pending',
  })

  return successResponse(res, 201, `Connection request sent to ${targetUser.name}`, {
    connectionId: connection._id,
    status      : 'pending_sent',
  })
})

// export const sendConnectionRequest = asyncHandler(async (req, res) => {
//   const senderId   = req.user.id
//   const receiverId = req.params.userId

//   if (senderId === receiverId) {
//     return errorResponse(res, 400, 'You cannot connect with yourself')
//   }

//   if (!receiverId.match(/^[0-9a-fA-F]{24}$/)) {
//     return errorResponse(res, 400, 'Invalid user ID')
//   }

//   const targetUser = await User.findById(receiverId).select('name')
//   if (!targetUser) return errorResponse(res, 404, 'User not found')

//   // Check existing connection
//   const existing = await Connection.findOne({
//     $or: [
//       { sender: senderId,   receiver: receiverId },
//       { sender: receiverId, receiver: senderId   },
//     ],
//   })

//   // 🔹 Get sender details (used in notification)
//   const sender = await User.findById(senderId).select('name')

//   if (existing) {
//     if (existing.status === 'accepted') {
//       return errorResponse(res, 400, 'You are already connected')
//     }

//     if (existing.status === 'pending') {
//       return errorResponse(res, 400, 'Connection request already sent')
//     }

//     // Re-send request
//     existing.status   = 'pending'
//     existing.sender   = senderId
//     existing.receiver = receiverId
//     await existing.save()

//     // ✅ CREATE NOTIFICATION (for receiver)
//     const alreadyNotified = await Notification.findOne({
//       userId: receiverId,
//       refId : senderId,
//       type  : 'connection_request',
//     })



//     if (!alreadyNotified) {
//       await Notification.create({
//         userId : receiverId, // ✅ RECEIVER gets notification
//         type   : 'connection_request',
//         title  : 'New Connection Request',
//         body   : `${sender.name} wants to connect with you`,
//         refId  : senderId,
//         refType: 'User',
//       })
//     }

//     return successResponse(res, 200, 'Connection request sent', {
//       connectionId: existing._id,
//       status      : 'pending_sent',
//     })
//   }

//   // Create new connection
//   const connection = await Connection.create({
//     sender  : senderId,
//     receiver: receiverId,
//     status  : 'pending',
//   })

//   // ✅ CREATE NOTIFICATION (for receiver)
//   await Notification.create({
//     userId : receiverId, // ✅ VERY IMPORTANT
//     type   : 'connection_request',
//     title  : 'New Connection Request',
//     body   : `${sender.name} wants to connect with you`,
//     refId  : senderId,
//     refType: 'User',
//   })

//   return successResponse(res, 201, `Connection request sent to ${targetUser.name}`, {
//     connectionId: connection._id,
//     status      : 'pending_sent',
//   })
// })

// ═════════════════════════════════════════════════════════════
// 7. ACCEPT CONNECTION REQUEST
//    Screen: Requests tab — "Accept" button
//
//    PUT /api/user/network/requests/:connectionId/accept
// ═════════════════════════════════════════════════════════════
export const acceptConnectionRequest = asyncHandler(async (req, res) => {
  const userId       = req.user.id
  const connectionId = req.params.connectionId

  const connection = await Connection.findOne({
    _id     : connectionId,
    receiver: userId,
    status  : 'pending',
  }).populate('sender', 'name')

  if (!connection) {
    return errorResponse(res, 404, 'Connection request not found')
  }

  connection.status = 'accepted'
  await connection.save()

  return successResponse(res, 200, `You are now connected with ${connection.sender.name}`, {
    connectionId: connection._id,
    status      : 'accepted',
  })
})

// ═════════════════════════════════════════════════════════════
// 8. DECLINE CONNECTION REQUEST
//    Screen: Requests tab — "Decline" button
//
//    PUT /api/user/network/requests/:connectionId/decline
// ═════════════════════════════════════════════════════════════
export const declineConnectionRequest = asyncHandler(async (req, res) => {
  const userId       = req.user.id
  const connectionId = req.params.connectionId

  const connection = await Connection.findOne({
    _id     : connectionId,
    receiver: userId,
    status  : 'pending',
  }).populate('sender', 'name')

  if (!connection) {
    return errorResponse(res, 404, 'Connection request not found')
  }

  connection.status = 'declined'
  await connection.save()

  return successResponse(res, 200, 'Connection request declined', {
    connectionId: connection._id,
    status      : 'declined',
  })
})

// ═════════════════════════════════════════════════════════════
// 9. WITHDRAW CONNECTION REQUEST (sender cancels)
//    Screen: Suggested tab — cancel pending request
//
//    DELETE /api/user/network/connect/:connectionId
// ═════════════════════════════════════════════════════════════
export const withdrawConnectionRequest = asyncHandler(async (req, res) => {
  const userId       = req.user.id
  const connectionId = req.params.connectionId

  const connection = await Connection.findOne({
    _id   : connectionId,
    sender: userId,
    status: 'pending',
  })

  if (!connection) {
    return errorResponse(res, 404, 'Connection request not found')
  }

  await Connection.findByIdAndDelete(connectionId)

  return successResponse(res, 200, 'Connection request withdrawn', {
    connectionId,
    status: 'withdrawn',
  })
})

// ═════════════════════════════════════════════════════════════
// 10. REMOVE CONNECTION
//    Screen: My Connections — remove an accepted connection
//
//    DELETE /api/user/network/connections/:connectionId
// ═════════════════════════════════════════════════════════════
export const removeConnection = asyncHandler(async (req, res) => {
  const userId       = req.user.id
  const connectionId = req.params.connectionId

  const connection = await Connection.findOne({
    _id   : connectionId,
    $or   : [{ sender: userId }, { receiver: userId }],
    status: 'accepted',
  })

  if (!connection) {
    return errorResponse(res, 404, 'Connection not found')
  }

  await Connection.findByIdAndDelete(connectionId)

  return successResponse(res, 200, 'Connection removed successfully')
})

// ═════════════════════════════════════════════════════════════
// 11. FOLLOW / UNFOLLOW USER
//    Screen: User Profile — "Followed" / "Follow" button
//
//    POST /api/user/network/follow/:userId
// ═════════════════════════════════════════════════════════════
export const toggleFollow = asyncHandler(async (req, res) => {
  const currentUserId = req.user.id
  const targetUserId  = req.params.userId

  if (currentUserId === targetUserId) {
    return errorResponse(res, 400, 'You cannot follow yourself')
  }

  const targetUser = await User.findById(targetUserId).select('name followers')
  if (!targetUser) return errorResponse(res, 404, 'User not found')

  const isAlreadyFollowing = targetUser.followers?.some(
    (f) => f.toString() === currentUserId.toString()
  )

  if (isAlreadyFollowing) {
    // Unfollow
    await Promise.all([
      User.findByIdAndUpdate(targetUserId, { $pull: { followers: currentUserId } }),
      User.findByIdAndUpdate(currentUserId, { $pull: { following: targetUserId } }),
    ])
    return successResponse(res, 200, `Unfollowed ${targetUser.name}`, {
      isFollowing: false,
    })
  } else {
    // Follow
    await Promise.all([
      User.findByIdAndUpdate(targetUserId, { $addToSet: { followers: currentUserId } }),
      User.findByIdAndUpdate(currentUserId, { $addToSet: { following: targetUserId } }),
    ])
    return successResponse(res, 200, `Following ${targetUser.name}`, {
      isFollowing: true,
    })
  }
})