// import Community     from '../models/Community.model.js'
// import CommunityCall from '../models/CommunityCall.model.js'
// import User          from '../models/User.model.js'
// import { getIO }     from '../../config/socket.js'
// import { createVideoSDKRoom, generateVideoSDKToken, validateVideoSDKRoom } from '../helper/videosdk.helper.js'
// import { successResponse, errorResponse } from '../../utils/apiResponse.js'
// import asyncHandler  from '../../utils/asyncHandler.js'

// // ─────────────────────────────────────────────────────────────
// // HELPER: format call for response
// // ─────────────────────────────────────────────────────────────
// const formatCall = (call, token = null) => ({
//   id          : call._id,
//   communityId : call.communityId,
//   roomId      : call.roomId,
//   callType    : call.callType,
//   status      : call.status,
//   initiator   : {
//     id          : call.initiator?._id || call.initiator,
//     name        : call.initiator?.name         || null,
//     profileImage: call.initiator?.profileImage || null,
//   },
//   participants: (call.participants || []).map((p) => ({
//     id          : p.user?._id || p.user,
//     name        : p.user?.name         || null,
//     profileImage: p.user?.profileImage || null,
//     joinedAt    : p.joinedAt,
//     leftAt      : p.leftAt || null,
//   })),
//   startedAt: call.startedAt || null,
//   endedAt  : call.endedAt   || null,
//   duration : call.duration  || 0,
//   createdAt: call.createdAt,
//   // VideoSDK join token — only returned when joining
//   ...(token && { token }),
// })

// // ═════════════════════════════════════════════════════════════
// // 1. INITIATE CALL (tap 📹 or 📞 icon in community chat)
// //
// //    Screen: Community Chat header → video icon / audio icon
// //
// //    What happens:
// //      → Creates VideoSDK room
// //      → Saves CommunityCall record (status: ringing)
// //      → Socket.IO broadcasts incoming_call to all members
// //      → Returns roomId + token to caller so they join immediately
// //
// //    POST /api/user/community/:communityId/calls
// //    Body: { callType: "video" | "audio" }
// // ═════════════════════════════════════════════════════════════
// export const initiateCall = asyncHandler(async (req, res) => {
//   const userId      = req.user.id
//   const communityId = req.params.communityId
//   const { callType } = req.body

//   // Validate callType
//   if (!['video', 'audio'].includes(callType)) {
//     return errorResponse(res, 400, 'callType must be "video" or "audio"')
//   }

//   // Verify community exists and user is a member
//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).populate('members.user', 'name profileImage').lean()

//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   // ── Check if there is already an active/ringing call ─────
//   const existingCall = await CommunityCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   }).lean()

//   if (existingCall) {
//     return errorResponse(res, 400, 'A call is already in progress in this community')
//   }

//   // ── Create VideoSDK room ──────────────────────────────────
//   let videoSDKRoom
//   try {
//     videoSDKRoom = await createVideoSDKRoom()
//   } catch (err) {
//     console.error('[VideoSDK] Room creation failed:', err.message)
//     return errorResponse(res, 500, 'Failed to create call room. Check VideoSDK credentials.')
//   }

//   // ── Generate join token for caller ───────────────────────
//   const joinToken = generateVideoSDKToken()

//   // ── Save call record in DB ────────────────────────────────
//   const call = await CommunityCall.create({
//     communityId,
//     roomId      : videoSDKRoom.roomId,
//     callType,
//     initiator   : userId,
//     status      : 'ringing',
//     participants: [{
//       user    : userId,
//       joinedAt: new Date(),
//     }],
//     startedAt: new Date(),
//   })

//   // Populate initiator for Socket payload
//   const caller = await User.findById(userId).select('name profileImage').lean()

//   // ── Socket.IO: notify all other community members ─────────
//   // They will see an incoming call screen
//   try {
//     const io = getIO()

//     // Get all member IDs except caller
//     const otherMemberIds = community.members
//       .filter((m) => m.user?._id?.toString() !== userId.toString())
//       .map((m) => m.user?._id?.toString())

//     // Emit incoming_call to each member's personal room
//     otherMemberIds.forEach((memberId) => {
//       io.to(`user:${memberId}`).emit('incoming_call', {
//         callId     : call._id,
//         communityId,
//         communityName: community.title,
//         communityAvatar: community.avatar,
//         roomId     : videoSDKRoom.roomId,
//         callType,
//         initiator  : {
//           id          : caller._id,
//           name        : caller.name,
//           profileImage: caller.profileImage || null,
//         },
//         status    : 'ringing',
//         createdAt : call.createdAt,
//       })
//     })

//     // Also notify the community room
//     io.to(`community:${communityId}`).emit('call_started', {
//       callId   : call._id,
//       callType,
//       roomId   : videoSDKRoom.roomId,
//       initiator: {
//         id          : caller._id,
//         name        : caller.name,
//         profileImage: caller.profileImage || null,
//       },
//     })

//     console.log(`[Call] ${callType} call started in community ${communityId} by ${caller.name}`)
//   } catch (err) {
//     console.error('[Socket] Call notification failed:', err.message)
//     // Don't return error — call is still created
//   }

//   // ── Return room details to caller ─────────────────────────
//   return successResponse(res, 201, 'Call initiated', {
//     call   : formatCall(call, joinToken),
//     // Caller uses these to join the VideoSDK room immediately
//     roomId : videoSDKRoom.roomId,
//     token  : joinToken,
//     callType,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 2. ACCEPT CALL (member taps Accept button)
// //
// //    What happens:
// //      → Adds user to participants
// //      → Returns VideoSDK token + roomId to join
// //      → Socket.IO notifies everyone call is now active
// //
// //    POST /api/user/community/:communityId/calls/:callId/accept
// // ═════════════════════════════════════════════════════════════
// export const acceptCall = asyncHandler(async (req, res) => {
//   const userId  = req.user.id
//   const { communityId, callId } = req.params

//   // Verify community membership
//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).lean()
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   // Find the call
//   const call = await CommunityCall.findOne({
//     _id        : callId,
//     communityId,
//     status     : { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   // Check if user already joined
//   const alreadyJoined = call.participants.some(
//     (p) => p.user.toString() === userId.toString()
//   )

//   if (!alreadyJoined) {
//     call.participants.push({ user: userId, joinedAt: new Date() })
//     call.status = 'active'
//     await call.save()
//   }

//   // Generate join token for this user
//   const joinToken = generateVideoSDKToken()

//   const user = await User.findById(userId).select('name profileImage').lean()

//   // Notify all community members that someone joined
//   try {
//     const io = getIO()
//     io.to(`community:${communityId}`).emit('call_participant_joined', {
//       callId,
//       communityId,
//       participant: {
//         id          : user._id,
//         name        : user.name,
//         profileImage: user.profileImage || null,
//       },
//       participantCount: call.participants.length,
//     })
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call accepted', {
//     call    : formatCall(call, joinToken),
//     // Use these to join the VideoSDK room
//     roomId  : call.roomId,
//     token   : joinToken,
//     callType: call.callType,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 3. DECLINE CALL (member taps Decline button)
// //
// //    POST /api/user/community/:communityId/calls/:callId/decline
// // ═════════════════════════════════════════════════════════════
// export const declineCall = asyncHandler(async (req, res) => {
//   const userId  = req.user.id
//   const { communityId, callId } = req.params

//   const call = await CommunityCall.findOne({
//     _id        : callId,
//     communityId,
//     status     : { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   // Add to declined list
//   if (!call.declinedBy.includes(userId)) {
//     call.declinedBy.push(userId)
//   }

//   // Check if ALL non-initiator members have declined
//   const community = await Community.findById(communityId).lean()
//   const otherMemberIds = community.members
//     .filter((m) => m.user.toString() !== call.initiator.toString())
//     .map((m) => m.user.toString())

//   const allDeclined = otherMemberIds.every((id) =>
//     call.declinedBy.map((d) => d.toString()).includes(id)
//   )

//   if (allDeclined) {
//     call.status  = 'declined'
//     call.endedAt = new Date()
//   }

//   await call.save()

//   const user = await User.findById(userId).select('name').lean()

//   try {
//     const io = getIO()
//     io.to(`community:${communityId}`).emit('call_declined', {
//       callId,
//       communityId,
//       declinedBy: { id: userId, name: user.name },
//       allDeclined,
//     })
//     // Also notify the caller personally
//     io.to(`user:${call.initiator.toString()}`).emit('call_declined', {
//       callId,
//       communityId,
//       declinedBy: { id: userId, name: user.name },
//     })
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call declined')
// })

// // ═════════════════════════════════════════════════════════════
// // 4. END CALL (any participant can end the call)
// //
// //    What happens:
// //      → Updates call status to ended
// //      → Calculates duration
// //      → Socket.IO tells all participants to disconnect
// //
// //    POST /api/user/community/:communityId/calls/:callId/end
// // ═════════════════════════════════════════════════════════════
// export const endCall = asyncHandler(async (req, res) => {
//   const userId  = req.user.id
//   const { communityId, callId } = req.params

//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).lean()
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   const call = await CommunityCall.findOne({
//     _id        : callId,
//     communityId,
//     status     : { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   // Mark user as left
//   const participant = call.participants.find(
//     (p) => p.user.toString() === userId.toString()
//   )
//   if (participant) participant.leftAt = new Date()

//   // Calculate duration from startedAt
//   const endedAt  = new Date()
//   const duration = call.startedAt
//     ? Math.floor((endedAt - new Date(call.startedAt)) / 1000)
//     : 0

//   call.status  = 'ended'
//   call.endedAt = endedAt
//   call.duration = duration
//   await call.save()

//   const user = await User.findById(userId).select('name').lean()

//   // Tell ALL community members to disconnect from VideoSDK room
//   try {
//     const io = getIO()
//     io.to(`community:${communityId}`).emit('call_ended', {
//       callId,
//       communityId,
//       endedBy : { id: userId, name: user.name },
//       duration,
//       roomId  : call.roomId,
//     })
//     console.log(`[Call] ${call.callType} call ended in community ${communityId} | duration: ${duration}s`)
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call ended', {
//     callId,
//     duration,
//     endedAt,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 5. GET ACTIVE CALL IN COMMUNITY
// //    Used when a user opens the community screen to check
// //    if there's an ongoing call they can join
// //
// //    GET /api/user/community/:communityId/calls/active
// // ═════════════════════════════════════════════════════════════
// export const getActiveCall = asyncHandler(async (req, res) => {
//   const userId      = req.user.id
//   const communityId = req.params.communityId

//   // Verify membership
//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).lean()
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   const call = await CommunityCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   })
//     .populate('initiator',          'name profileImage')
//     .populate('participants.user',  'name profileImage')
//     .lean()

//   if (!call) {
//     return successResponse(res, 200, 'No active call', { activeCall: null })
//   }

//   // Check if current user is already a participant
//   const isParticipant = call.participants.some(
//     (p) => p.user?._id?.toString() === userId.toString()
//   )

//   return successResponse(res, 200, 'Active call fetched', {
//     activeCall  : formatCall(call),
//     isParticipant,
//     canJoin     : !isParticipant && call.status === 'active',
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 6. REJOIN CALL (user was in call, left, wants to rejoin)
// //    Returns a fresh token for the same room
// //
// //    POST /api/user/community/:communityId/calls/:callId/rejoin
// // ═════════════════════════════════════════════════════════════
// export const rejoinCall = asyncHandler(async (req, res) => {
//   const userId  = req.user.id
//   const { communityId, callId } = req.params

//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).lean()
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   const call = await CommunityCall.findOne({
//     _id        : callId,
//     communityId,
//     status     : 'active',
//   })
//   if (!call) return errorResponse(res, 404, 'No active call to rejoin')

//   // Update leftAt → null (rejoined)
//   const participant = call.participants.find(
//     (p) => p.user.toString() === userId.toString()
//   )
//   if (participant) {
//     participant.leftAt = null
//   } else {
//     call.participants.push({ user: userId, joinedAt: new Date() })
//   }
//   await call.save()

//   const joinToken = generateVideoSDKToken()

//   return successResponse(res, 200, 'Rejoined call', {
//     roomId  : call.roomId,
//     token   : joinToken,
//     callType: call.callType,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 7. GET CALL HISTORY FOR COMMUNITY
// //    GET /api/user/community/:communityId/calls/history
// //    ?page=1&limit=20
// // ═════════════════════════════════════════════════════════════
// export const getCallHistory = asyncHandler(async (req, res) => {
//   const userId      = req.user.id
//   const communityId = req.params.communityId
//   const { page = 1, limit = 20 } = req.query
//   const skip        = (Number(page) - 1) * Number(limit)

//   const community = await Community.findOne({
//     _id          : communityId,
//     'members.user': userId,
//     isActive     : true,
//   }).lean()
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   const [calls, total] = await Promise.all([
//     CommunityCall.find({ communityId })
//       .populate('initiator',         'name profileImage')
//       .populate('participants.user', 'name profileImage')
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(Number(limit))
//       .lean(),
//     CommunityCall.countDocuments({ communityId }),
//   ])

//   return successResponse(res, 200, 'Call history fetched', {
//     calls: calls.map((c) => formatCall(c)),
//     pagination: {
//       total,
//       page      : Number(page),
//       limit     : Number(limit),
//       totalPages: Math.ceil(total / Number(limit)),
//       hasMore   : Number(page) * Number(limit) < total,
//     },
//   })
// })


import Community from '../models/Community.model.js'
import CommunityCall from '../models/CommunityCall.model.js'
import User from '../models/User.model.js'
import Organizer from '../../organizer/models/Organizer.model.js'
import { getIO } from '../../config/socket.js'
import {
  createVideoSDKRoom,
  generateVideoSDKToken,
} from '../helper/videosdk.helper.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

/* ───────────────────────────────
   🔥 ACTOR DETECTION (FIXED ROOT ISSUE)
─────────────────────────────── */
// const getActor = (req) => {
//   if (req.user) {
//     // 🔥 detect based on role
//     if (req.user.role === 'organizer') {
//       return {
//         id: req.user.id,
//         model: 'Organizer', // ✅ FIX
//       }
//     }

//     return {
//       id: req.user.id,
//       model: 'User',
//     }
//   }

//   return null
// }

// /* ───────────────────────────────
//    🔥 COMMUNITY ACCESS CHECK (FIXED)
// ─────────────────────────────── */
// const getCommunityWithAccess = async (communityId, actor) => {
//   const community = await Community.findOne({
//     _id: communityId,
//     isActive: true,
//   })

//   if (!community) return null

//   // ✅ check members
//   const isMember = community.members.some(
//     (m) =>
//       m.user.toString() === actor.id.toString() &&
//       m.model === actor.model
//   )

//   // ✅ check creator (VERY IMPORTANT)
//   const isCreator =
//     community.createdBy.toString() === actor.id.toString() &&
//     community.createdByModel === actor.model

//   if (!isMember && !isCreator) return null

//   return community
// }

// /* ───────────────────────────────
//    INITIATE CALL
// ─────────────────────────────── */
// export const initiateCall = asyncHandler(async (req, res) => {

//   // console.log("REQ.USER:", req.user)
//   // console.log("REQ.ORGANIZER:", req.organizer)
//   // const actor = getActor(req)
//   // console.log("ACTOR:", actor)

// console.log("ACTOR:", actor)
// console.log("COMMUNITY MEMBERS:", community.members)

//   const { communityId } = req.params
//   console.log("COMMUNITY ID:", communityId)
//   const { callType } = req.body

//   if (!actor) {
//     return errorResponse(res, 401, 'Unauthorized')
//   }

//   if (!['video', 'audio'].includes(callType)) {
//     return errorResponse(res, 400, 'Invalid call type')
//   }

//   const community = await getCommunityWithAccess(communityId, actor)

//   if (!community) {
//     return errorResponse(res, 404, 'Community not found or access denied')
//   }

//   const existingCall = await CommunityCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   })

//   if (existingCall) {
//     return errorResponse(res, 400, 'Call already in progress')
//   }

//   const room = await createVideoSDKRoom()
//   const token = generateVideoSDKToken()

//   const call = await CommunityCall.create({
//     communityId,
//     roomId: room.roomId,
//     callType,
//     initiator: actor.id,
//     initiatorModel: actor.model,
//     status: 'ringing',
//     participants: [
//       {
//         user: actor.id,
//         model: actor.model,
//         joinedAt: new Date(),
//       },
//     ],
//     startedAt: new Date(),
//   })

//   const caller =
//     actor.model === 'User'
//       ? await User.findById(actor.id).select('name profileImage')
//       : await Organizer.findById(actor.id).select('name profileImage')

//   const io = getIO()

//   community.members.forEach((m) => {
//     if (m.user.toString() !== actor.id.toString()) {
//       io.to(`${m.model.toLowerCase()}:${m.user.toString()}`).emit('incoming_call', {
//         callId: call._id,
//         roomId: room.roomId,
//         callType,
//         initiator: caller,
//       })
//     }
//   })

//   return successResponse(res, 201, 'Call initiated', {
//     roomId: room.roomId,
//     token,
//   })
// })


const getActor = (req) => {
  if (req.user) {
    return {
      id: req.user.id,
      model: req.user.role === 'organizer' ? 'Organizer' : 'User',
    }
  }

  if (req.organizer) {
    return {
      id: req.organizer.id,
      model: 'Organizer',
    }
  }

  return null
}

/* ───────────────────────────────
   ✅ COMMUNITY ACCESS CHECK (SAFE)
─────────────────────────────── */
const getCommunityWithAccess = async (communityId, actor) => {
  if (!actor) return null

  const community = await Community.findOne({
    _id: communityId,
    isActive: true,
  })

  if (!community) return null

  // ✅ SAFE MEMBER CHECK (handles old data without model)
  const isMember = community.members.some(
    (m) =>
      m.user.toString() === actor.id.toString() &&
      (!m.model || m.model === actor.model)
  )

  // ✅ CREATOR CHECK
  const isCreator =
    community.createdBy?.toString() === actor.id.toString() &&
    (!community.createdByModel ||
      community.createdByModel === actor.model)

  if (!isMember && !isCreator) return null

  return community
}

/* ───────────────────────────────
   ✅ INITIATE CALL
─────────────────────────────── */
export const initiateCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)

  if (!actor) {
    return errorResponse(res, 401, 'Unauthorized')
  }

  const { communityId } = req.params
  const { callType } = req.body

  if (!['video', 'audio'].includes(callType)) {
    return errorResponse(res, 400, 'Invalid call type')
  }

  const community = await getCommunityWithAccess(communityId, actor)

  if (!community) {
    return errorResponse(res, 404, 'Community not found or access denied')
  }

  const existingCall = await CommunityCall.findOne({
    communityId,
    status: { $in: ['ringing', 'active'] },
  })

  if (existingCall) {
    return errorResponse(res, 400, 'Call already in progress')
  }

  const room = await createVideoSDKRoom()
  const token = generateVideoSDKToken()

  const call = await CommunityCall.create({
    communityId,
    roomId: room.roomId,
    callType,
    initiator: actor.id,
    initiatorModel: actor.model,
    status: 'ringing',
    participants: [
      {
        user: actor.id,
        model: actor.model,
        joinedAt: new Date(),
      },
    ],
    startedAt: new Date(),
  })

  const caller =
    actor.model === 'User'
      ? await User.findById(actor.id).select('name profileImage')
      : await Organizer.findById(actor.id).select('name profileImage')

  const io = getIO()

  community.members.forEach((m) => {
    if (m.user.toString() !== actor.id.toString()) {
      const roomName = `${(m.model || 'user').toLowerCase()}:${m.user}`

      io.to(roomName).emit('incoming_call', {
        callId: call._id,
        roomId: room.roomId,
        callType,
        initiator: caller,
      })
    }
  })

  return successResponse(res, 201, 'Call initiated', {
    roomId: room.roomId,
    token,
  })
})

/* ───────────────────────────────
   ACCEPT CALL
─────────────────────────────── */
export const acceptCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)
  const { communityId, callId } = req.params

  const community = await getCommunityWithAccess(communityId, actor)
  if (!community) {
    return errorResponse(res, 404, 'Access denied')
  }

  const call = await CommunityCall.findOne({
    _id: callId,
    communityId,
    status: { $in: ['ringing', 'active'] },
  })

  if (!call) {
    return errorResponse(res, 404, 'Call not found')
  }

  const exists = call.participants.some(
    (p) =>
      p.user.toString() === actor.id.toString() &&
      p.model === actor.model
  )

  if (!exists) {
    call.participants.push({
      user: actor.id,
      model: actor.model,
      joinedAt: new Date(),
    })
  }

  call.status = 'active'
  await call.save()

  const token = generateVideoSDKToken()

  return successResponse(res, 200, 'Call accepted', {
    roomId: call.roomId,
    token,
  })
})

/* ───────────────────────────────
   DECLINE CALL
─────────────────────────────── */
export const declineCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)
  const { communityId, callId } = req.params

  const call = await CommunityCall.findOne({
    _id: callId,
    communityId,
  })

  if (!call) {
    return errorResponse(res, 404, 'Call not found')
  }

  if (!call.declinedBy) call.declinedBy = []

  const already = call.declinedBy.some(
    (id) => id.toString() === actor.id.toString()
  )

  if (!already) {
    call.declinedBy.push(actor.id)
  }

  await call.save()

  return successResponse(res, 200, 'Call declined')
})

/* ───────────────────────────────
   END CALL
─────────────────────────────── */
// export const endCall = asyncHandler(async (req, res) => {
//   const actor = getActor(req)
//   const { communityId, callId } = req.params

//   const call = await CommunityCall.findOne({
//     _id: callId,
//     communityId,
//   })

//   if (!call) {
//     return errorResponse(res, 404, 'Call not found')
//   }

//   call.status = 'ended'
//   call.endedAt = new Date()
//   await call.save()

//   const io = getIO()
//   io.to(`community:${communityId}`).emit('call_ended', {
//     callId,
//     endedBy: actor,
//   })

//   return successResponse(res, 200, 'Call ended')
// })



// export const endCall = asyncHandler(async (req, res) => {
//   const actor = getActor(req)
//   const { communityId, callId } = req.params

//   const call = await CommunityCall.findOne({
//     _id: callId,
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   })

//   if (!call) {
//     return errorResponse(res, 404, 'Call not found or already ended')
//   }

//   console.log("ACTOR:", actor)
//   console.log("PARTICIPANTS:", call.participants)

//   // ✅ FIXED: only match by user id (NO model field exists in DB)
//   const participant = call.participants.find(
//     (p) => p.user.toString() === actor.id.toString()
//   )

//   if (!participant) {
//     return errorResponse(res, 400, 'You are not part of this call')
//   }

//   // 🔹 mark user as left
//   participant.leftAt = new Date()

//   // 🔹 active participants = those who have NOT left
//   const activeParticipants = call.participants.filter(
//     (p) => !p.leftAt
//   )

//   const io = getIO()

//   // 🔥 if last participant leaves → end call
//   if (activeParticipants.length === 0) {
//     call.status = 'ended'
//     call.endedAt = new Date()

//     io.to(`community:${communityId}`).emit('call_ended', {
//       callId,
//       reason: 'all_left',
//     })
//   } else {
//     // 🔹 notify others someone left
//     io.to(`community:${communityId}`).emit('participant_left', {
//       callId,
//       userId: actor.id,
//       remaining: activeParticipants.length,
//     })
//   }

//   await call.save()

//   return successResponse(res, 200, 'Left call successfully', {
//     remainingParticipants: activeParticipants.length,
//   })
// })


export const endCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)
  const { communityId, callId } = req.params

  const call = await CommunityCall.findOne({
    _id: callId,
    communityId,
    status: { $in: ['ringing', 'active'] },
  })

  if (!call) {
    return errorResponse(res, 404, 'Call not found or already ended')
  }

  // ✅ FIX 1: mark ALL entries as left (handles old duplicates)
  call.participants.forEach((p) => {
    if (
      p.user.toString() === actor.id.toString() &&
      !p.leftAt
    ) {
      p.leftAt = new Date()
    }
  })

  // ✅ FIX 2: count UNIQUE active users
  const activeUsers = new Set(
    call.participants
      .filter((p) => !p.leftAt)
      .map((p) => p.user.toString())
  )

  const activeCount = activeUsers.size

  const io = getIO()

  if (activeCount === 0) {
    // 🔥 end call
    call.status = 'ended'
    call.endedAt = new Date()

    io.to(`community:${communityId}`).emit('call_ended', {
      callId,
      reason: 'all_left',
    })
  } else {
    // 🔹 notify others
    io.to(`community:${communityId}`).emit('participant_left', {
      callId,
      userId: actor.id,
      remaining: activeCount,
    })
  }

  await call.save()

  return successResponse(res, 200, 'Left call successfully', {
    remainingParticipants: activeCount,
  })
})

/* ───────────────────────────────
   GET ACTIVE CALL
─────────────────────────────── */
// export const getActiveCall = asyncHandler(async (req, res) => {
//   const actor = getActor(req)
//   const { communityId } = req.params

//   const community = await getCommunityWithAccess(communityId, actor)
//   if (!community) {
//     return errorResponse(res, 404, 'Access denied')
//   }

//   const call = await CommunityCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   })

//   if (!call) {
//     return successResponse(res, 200, 'No active call', {
//       activeCall: null,
//     })
//   }

//   return successResponse(res, 200, 'Active call found', {
//     activeCall: call,
//   })
// })

// export const getCallHistory = asyncHandler(async (req, res) => {
//   const { communityId } = req.params
//   const { page = 1, limit = 20 } = req.query

//   const skip = (page - 1) * limit

//   const calls = await CommunityCall.find({ communityId })
//     .sort({ createdAt: -1 })
//     .skip(skip)
//     .limit(Number(limit))

//   return successResponse(res, 200, 'Call history fetched', {
//     calls,
//   })
// })

export const getActiveCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)
  const { communityId } = req.params

  // ✅ Check access
  const community = await getCommunityWithAccess(communityId, actor)
  if (!community) {
    return errorResponse(res, 404, 'Access denied')
  }

  // ✅ Get active/ringing call
  const call = await CommunityCall.findOne({
    communityId,
    status: { $in: ['ringing', 'active'] },
  }).lean()

  if (!call) {
    return successResponse(res, 200, 'No active call', {
      activeCall: null,
    })
  }

  // 🔥 STEP 1: Only active participants (not left)
  const activeRaw = call.participants.filter(p => !p.leftAt)

  // 🔥 STEP 2: Remove duplicates (keep latest join per user)
  const uniqueMap = new Map()

  activeRaw.forEach(p => {
    const userId = p.user.toString()

    if (
      !uniqueMap.has(userId) ||
      new Date(p.joinedAt) > new Date(uniqueMap.get(userId).joinedAt)
    ) {
      uniqueMap.set(userId, p)
    }
  })

  const uniqueParticipants = Array.from(uniqueMap.values())

  // 🔥 STEP 3: derive flags
  const isParticipant = uniqueParticipants.some(
    p => p.user.toString() === actor.id.toString()
  )

  const canJoin = !isParticipant && call.status === 'active'

  // 🔥 STEP 4: final clean response
  const cleanedCall = {
    ...call,
    participants: uniqueParticipants,
    activeParticipantCount: uniqueParticipants.length,
    isParticipant,
    canJoin,
  }

  return successResponse(res, 200, 'Active call found', {
    activeCall: cleanedCall,
  })
})

export const getCallHistory = asyncHandler(async (req, res) => {
  const { communityId } = req.params
  const { page = 1, limit = 20 } = req.query

  const skip = (page - 1) * limit

  const calls = await CommunityCall.find({ communityId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))

  // ✅ ADD HERE
  const formattedCalls = calls.map(call => {
    // total unique users (joined anytime)
    const uniqueUsers = new Set(
      call.participants.map(p => p.user.toString())
    )

    // currently active users (still in call)
    const activeUsers = new Set(
      call.participants
        .filter(p => !p.leftAt)
        .map(p => p.user.toString())
    )

    return {
      ...call.toObject(),
      participantCount: uniqueUsers.size,
      activeParticipantCount: activeUsers.size
    }
  })

  return successResponse(res, 200, 'Call history fetched', {
    calls: formattedCalls,
  })
})





export const rejoinCall = asyncHandler(async (req, res) => {
  const actor = getActor(req)
  const { communityId, callId } = req.params

  const call = await CommunityCall.findOne({
    _id: callId,
    communityId,
    status: 'active',
  })

  if (!call) {
    return errorResponse(res, 404, 'No active call to rejoin')
  }

  const exists = call.participants.some(
    (p) =>
      p.user.toString() === actor.id.toString() &&
      p.model === actor.model
  )

  if (!exists) {
    call.participants.push({
      user: actor.id,
      model: actor.model,
      joinedAt: new Date(),
    })
  }

  await call.save()

  const token = generateVideoSDKToken()

  return successResponse(res, 200, 'Rejoined call', {
    roomId: call.roomId,
    token,
  })
})