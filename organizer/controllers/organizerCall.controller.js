// import OrganizerCall  from '../models/OrganizerCall.model.js'
// import Organizer      from '../models/Organizer.model.js'
// import Community      from '../../user/models/Community.model.js'
// import User           from '../../user/models/User.model.js'
// // import DirectConversation from '../../user/models/DirectConversation.model.js'
// import { getIO }      from '../../config/socket.js'
// import { createVideoSDKRoom, generateVideoSDKToken } from '../helper/videosdk.helper.js'
// import { successResponse, errorResponse } from '../../utils/apiResponse.js'
// import asyncHandler   from '../../utils/asyncHandler.js'

// // ─────────────────────────────────────────────────────────────
// // HELPER: format call for response
// // ─────────────────────────────────────────────────────────────
// const formatCall = (call, token = null) => ({
//   id          : call._id,
//   roomId      : call.roomId,
//   callType    : call.callType,
//   callContext : call.callContext,
//   status      : call.status,
//   communityId : call.communityId   || null,
//   targetUserId: call.targetUserId  || null,
//   participants: (call.participants || []).map((p) => ({
//     id             : p.participantId,
//     participantType: p.participantType,
//     joinedAt       : p.joinedAt,
//     leftAt         : p.leftAt || null,
//   })),
//   startedAt: call.startedAt || null,
//   endedAt  : call.endedAt   || null,
//   duration : call.duration  || 0,
//   createdAt: call.createdAt,
//   ...(token && { token }),
// })

// // ═════════════════════════════════════════════════════════════
// // 1. INITIATE COMMUNITY CALL
// //    Screen: Community Chat header → 📹 or 📞 icon
// //
// //    POST /api/organizer/calls/community/:communityId
// //    Body: { callType: "video" | "audio" }
// // ═════════════════════════════════════════════════════════════
// export const initiateCommunityCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const communityId = req.params.communityId
//   const { callType } = req.body

//   if (!['video', 'audio'].includes(callType)) {
//     return errorResponse(res, 400, 'callType must be "video" or "audio"')
//   }

//   // Verify organizer created this community
//   const community = await Community.findOne({
//     _id      : communityId,
//     createdBy: organizerId,
//     isActive : true,
//   }).populate('members.user', 'name profileImage').lean()

//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   // Check no active call already
//   const existing = await OrganizerCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   })
//   if (existing) return errorResponse(res, 400, 'A call is already in progress in this community')

//   // Create VideoSDK room
//   let roomData
//   try {
//     roomData = await createVideoSDKRoom()
//   } catch (err) {
//     console.error('[VideoSDK] Room creation failed:', err.message)
//     return errorResponse(res, 500, 'Failed to create call room. Check VideoSDK credentials.')
//   }

//   const joinToken = generateVideoSDKToken()

//   const call = await OrganizerCall.create({
//     organizerId,
//     roomId      : roomData.roomId,
//     callType,
//     callContext : 'community',
//     communityId,
//     status      : 'ringing',
//     participants: [{
//       participantId  : organizerId,
//       participantType: 'organizer',
//       joinedAt       : new Date(),
//     }],
//     startedAt: new Date(),
//   })

//   const organizer = await Organizer.findById(organizerId).select('name profileImage').lean()

//   // Notify all community members via Socket.IO
//   try {
//     const io       = getIO()
//     const memberIds = community.members
//       .filter((m) => m.user?._id?.toString() !== organizerId.toString())
//       .map((m) => m.user?._id?.toString())

//     memberIds.forEach((memberId) => {
//       io.to(`user:${memberId}`).emit('incoming_call', {
//         callId         : call._id,
//         communityId,
//         communityName  : community.title,
//         communityAvatar: community.avatar || null,
//         roomId         : roomData.roomId,
//         callType,
//         callContext    : 'community',
//         initiator      : {
//           id          : organizerId,
//           name        : organizer.name,
//           profileImage: organizer.profileImage || null,
//           type        : 'organizer',
//         },
//         status   : 'ringing',
//         createdAt: call.createdAt,
//       })
//     })

//     io.to(`community:${communityId}`).emit('call_started', {
//       callId   : call._id,
//       callType,
//       roomId   : roomData.roomId,
//       initiator: { id: organizerId, name: organizer.name, type: 'organizer' },
//     })
//   } catch (err) {
//     console.error('[Socket] Community call notification failed:', err.message)
//   }

//   return successResponse(res, 201, 'Community call initiated', {
//     call    : formatCall(call, joinToken),
//     roomId  : roomData.roomId,
//     token   : joinToken,
//     callType,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 2. INITIATE DIRECT CALL (to a specific user)
// //    Screen: Message chat header → 📹 or 📞
// //            OR Attendees screen Message button → then call
// //
// //    POST /api/organizer/calls/direct/:userId
// //    Body: { callType: "video" | "audio" }
// // ═════════════════════════════════════════════════════════════
// export const initiateDirectCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const targetUserId = req.params.userId
//   const { callType } = req.body

//   if (!['video', 'audio'].includes(callType)) {
//     return errorResponse(res, 400, 'callType must be "video" or "audio"')
//   }

//   // Verify target user exists
//   const targetUser = await User.findById(targetUserId)
//     .select('name profileImage isOnline')
//   if (!targetUser) return errorResponse(res, 404, 'User not found')

//   // Check no active call between these two
//   const existing = await OrganizerCall.findOne({
//     organizerId,
//     targetUserId,
//     status: { $in: ['ringing', 'active'] },
//   })
//   if (existing) return errorResponse(res, 400, 'A call is already in progress with this user')

//   // Create VideoSDK room
//   let roomData
//   try {
//     roomData = await createVideoSDKRoom()
//   } catch (err) {
//     console.error('[VideoSDK] Room creation failed:', err.message)
//     return errorResponse(res, 500, 'Failed to create call room. Check VideoSDK credentials.')
//   }

//   const joinToken = generateVideoSDKToken()

//   const call = await OrganizerCall.create({
//     organizerId,
//     roomId      : roomData.roomId,
//     callType,
//     callContext : 'direct',
//     targetUserId,
//     status      : 'ringing',
//     participants: [{
//       participantId  : organizerId,
//       participantType: 'organizer',
//       joinedAt       : new Date(),
//     }],
//     startedAt: new Date(),
//   })

//   const organizer = await Organizer.findById(organizerId).select('name profileImage').lean()

//   // Notify target user via Socket.IO
//   try {
//     const io = getIO()
//     io.to(`user:${targetUserId}`).emit('incoming_call', {
//       callId     : call._id,
//       roomId     : roomData.roomId,
//       callType,
//       callContext: 'direct',
//       initiator  : {
//         id          : organizerId,
//         name        : organizer.name,
//         profileImage: organizer.profileImage || null,
//         type        : 'organizer',
//       },
//       status   : 'ringing',
//       createdAt: call.createdAt,
//     })
//   } catch (err) {
//     console.error('[Socket] Direct call notification failed:', err.message)
//   }

//   return successResponse(res, 201, 'Direct call initiated', {
//     call    : formatCall(call, joinToken),
//     roomId  : roomData.roomId,
//     token   : joinToken,
//     callType,
//     targetUser: {
//       id          : targetUser._id,
//       name        : targetUser.name,
//       profileImage: targetUser.profileImage || null,
//     },
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 3. USER ACCEPTS CALL
// //    POST /api/organizer/calls/:callId/accept
// //    (called by the USER side — token from user)
// // ═════════════════════════════════════════════════════════════
// export const acceptCall = asyncHandler(async (req, res) => {
//   const userId = req.user.id
//   const callId = req.params.callId

//   const call = await OrganizerCall.findOne({
//     _id   : callId,
//     status: { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   // For community call — verify user is a community member
//   if (call.callContext === 'community' && call.communityId) {
//     const community = await Community.findOne({
//       _id          : call.communityId,
//       'members.user': userId,
//       isActive     : true,
//     })
//     if (!community) return errorResponse(res, 403, 'You are not a member of this community')
//   }

//   // For direct call — verify this is the intended recipient
//   if (call.callContext === 'direct') {
//     if (call.targetUserId.toString() !== userId.toString()) {
//       return errorResponse(res, 403, 'This call is not for you')
//     }
//   }

//   // Add user to participants if not already there
//   const alreadyIn = call.participants.some(
//     (p) => p.participantId.toString() === userId.toString()
//   )
//   if (!alreadyIn) {
//     call.participants.push({
//       participantId  : userId,
//       participantType: 'user',
//       joinedAt       : new Date(),
//     })
//     call.status = 'active'
//     await call.save()
//   }

//   const joinToken = generateVideoSDKToken()

//   const user = await User.findById(userId).select('name profileImage').lean()

//   // Notify others
//   try {
//     const io = getIO()
//     const room = call.callContext === 'community'
//       ? `community:${call.communityId}`
//       : `user:${call.organizerId}`

//     io.to(room).emit('call_participant_joined', {
//       callId,
//       participant: {
//         id          : userId,
//         name        : user.name,
//         profileImage: user.profileImage || null,
//         type        : 'user',
//       },
//       participantCount: call.participants.length,
//     })
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call accepted', {
//     call    : formatCall(call, joinToken),
//     roomId  : call.roomId,
//     token   : joinToken,
//     callType: call.callType,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 4. USER DECLINES CALL
// //    POST /api/organizer/calls/:callId/decline
// // ═════════════════════════════════════════════════════════════
// export const declineCall = asyncHandler(async (req, res) => {
//   const userId = req.user.id
//   const callId = req.params.callId

//   const call = await OrganizerCall.findOne({
//     _id   : callId,
//     status: { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   // Add to declined list
//   const alreadyDeclined = call.declinedBy.some(
//     (d) => d.userId?.toString() === userId.toString()
//   )
//   if (!alreadyDeclined) {
//     call.declinedBy.push({ userId, declinedAt: new Date() })
//   }

//   // For community calls — check if all members declined
//   let allDeclined = false
//   if (call.callContext === 'community' && call.communityId) {
//     const community = await Community.findById(call.communityId).lean()
//     const otherMemberIds = community.members
//       .filter((m) => m.user.toString() !== call.organizerId.toString())
//       .map((m) => m.user.toString())

//     const declinedIds = call.declinedBy.map((d) => d.userId?.toString())
//     allDeclined = otherMemberIds.every((id) => declinedIds.includes(id))
//   } else if (call.callContext === 'direct') {
//     // For direct — if the one person declined, call is declined
//     allDeclined = true
//   }

//   if (allDeclined) {
//     call.status  = 'declined'
//     call.endedAt = new Date()
//   }

//   await call.save()

//   const user = await User.findById(userId).select('name').lean()

//   try {
//     const io = getIO()
//     // Notify organizer
//     io.to(`organizer:${call.organizerId}`).emit('call_declined', {
//       callId,
//       declinedBy : { id: userId, name: user.name, type: 'user' },
//       allDeclined,
//     })

//     if (call.callContext === 'community') {
//       io.to(`community:${call.communityId}`).emit('call_declined', {
//         callId,
//         declinedBy: { id: userId, name: user.name },
//         allDeclined,
//       })
//     }
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call declined')
// })

// // ═════════════════════════════════════════════════════════════
// // 5. END CALL (organizer or any participant)
// //    POST /api/organizer/calls/:callId/end
// // ═════════════════════════════════════════════════════════════
// export const endCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const callId      = req.params.callId

//   const call = await OrganizerCall.findOne({
//     _id        : callId,
//     organizerId,
//     status     : { $in: ['ringing', 'active'] },
//   })
//   if (!call) return errorResponse(res, 404, 'Call not found or already ended')

//   const endedAt  = new Date()
//   const duration = call.startedAt
//     ? Math.floor((endedAt - new Date(call.startedAt)) / 1000)
//     : 0

//   call.status   = 'ended'
//   call.endedAt  = endedAt
//   call.duration = duration
//   await call.save()

//   const organizer = await Organizer.findById(organizerId).select('name').lean()

//   // Notify everyone to disconnect from VideoSDK
//   try {
//     const io = getIO()

//     if (call.callContext === 'community' && call.communityId) {
//       io.to(`community:${call.communityId}`).emit('call_ended', {
//         callId,
//         communityId: call.communityId,
//         endedBy    : { id: organizerId, name: organizer.name, type: 'organizer' },
//         duration,
//         roomId     : call.roomId,
//       })
//     } else if (call.callContext === 'direct' && call.targetUserId) {
//       io.to(`user:${call.targetUserId}`).emit('call_ended', {
//         callId,
//         endedBy : { id: organizerId, name: organizer.name, type: 'organizer' },
//         duration,
//         roomId  : call.roomId,
//       })
//     }
//   } catch { /* Socket not critical */ }

//   return successResponse(res, 200, 'Call ended', {
//     callId,
//     duration,
//     endedAt,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 6. GET ACTIVE COMMUNITY CALL
// //    GET /api/organizer/calls/community/:communityId/active
// // ═════════════════════════════════════════════════════════════
// export const getActiveCommunityCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const communityId = req.params.communityId

//   const community = await Community.findOne({
//     _id: communityId, createdBy: organizerId, isActive: true,
//   })
//   if (!community) return errorResponse(res, 404, 'Community not found or access denied')

//   const call = await OrganizerCall.findOne({
//     communityId,
//     status: { $in: ['ringing', 'active'] },
//   }).lean()

//   if (!call) return successResponse(res, 200, 'No active call', { activeCall: null })

//   const isInitiator = call.organizerId.toString() === organizerId.toString()
//   const isParticipant = call.participants.some(
//     (p) => p.participantId.toString() === organizerId.toString()
//   )

//   return successResponse(res, 200, 'Active call fetched', {
//     activeCall   : formatCall(call),
//     isInitiator,
//     isParticipant,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 7. REJOIN CALL
// //    POST /api/organizer/calls/:callId/rejoin
// // ═════════════════════════════════════════════════════════════
// export const rejoinCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const callId      = req.params.callId

//   const call = await OrganizerCall.findOne({
//     _id        : callId,
//     organizerId,
//     status     : 'active',
//   })
//   if (!call) return errorResponse(res, 404, 'No active call to rejoin')

//   // Update leftAt → null (rejoined)
//   const participant = call.participants.find(
//     (p) =>
//       p.participantId.toString() === organizerId.toString() &&
//       p.participantType === 'organizer'
//   )
//   if (participant) {
//     participant.leftAt = null
//   } else {
//     call.participants.push({
//       participantId  : organizerId,
//       participantType: 'organizer',
//       joinedAt       : new Date(),
//     })
//   }
//   await call.save()

//   const joinToken = generateVideoSDKToken()

//   return successResponse(res, 200, 'Rejoined call', {
//     roomId  : call.roomId,
//     token   : joinToken,
//     callType: call.callType,
//     callId  : call._id,
//   })
// })

// // ═════════════════════════════════════════════════════════════
// // 8. GET CALL HISTORY (all calls by this organizer)
// //    GET /api/organizer/calls/history?page=1&limit=20&type=video|audio|all
// // ═════════════════════════════════════════════════════════════
// export const getCallHistory = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const { page = 1, limit = 20, type, context } = req.query
//   const skip = (Number(page) - 1) * Number(limit)

//   const query = { organizerId }
//   if (type    && type    !== 'all') query.callType    = type
//   if (context && context !== 'all') query.callContext = context

//   const [calls, total] = await Promise.all([
//     OrganizerCall.find(query)
//       .sort({ createdAt: -1 })
//       .skip(skip)
//       .limit(Number(limit))
//       .lean(),
//     OrganizerCall.countDocuments(query),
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

// // ═════════════════════════════════════════════════════════════
// // 9. USER-SIDE: GET INCOMING/ACTIVE DIRECT CALL
// //    Called by USER to check if organizer is calling them
// //    GET /api/user/calls/active
// // ═════════════════════════════════════════════════════════════
// export const getUserActiveCall = asyncHandler(async (req, res) => {
//   const userId = req.user.id

//   const call = await OrganizerCall.findOne({
//     targetUserId: userId,
//     status      : { $in: ['ringing', 'active'] },
//   }).lean()

//   if (!call) return successResponse(res, 200, 'No active call', { activeCall: null })

//   return successResponse(res, 200, 'Active call fetched', {
//     activeCall   : formatCall(call),
//     isParticipant: call.participants.some(
//       (p) => p.participantId.toString() === userId.toString()
//     ),
//   })
// })

// export const cancelCall = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const callId      = req.params.callId

//   const call = await OrganizerCall.findOne({
//     _id        : callId,
//     organizerId,
//     status     : 'ringing',
//   })

//   if (!call) {
//     return errorResponse(res, 404, 'Call not found or cannot be cancelled')
//   }

//   call.status  = 'cancelled'
//   call.endedAt = new Date()
//   await call.save()

//   try {
//     const io = getIO()

//     if (call.callContext === 'community') {
//       io.to(`community:${call.communityId}`).emit('call_cancelled', {
//         callId,
//         communityId: call.communityId,
//         cancelledBy: { id: organizerId, type: 'organizer' },
//       })
//     } else if (call.callContext === 'direct') {
//       io.to(`user:${call.targetUserId}`).emit('call_cancelled', {
//         callId,
//         cancelledBy: { id: organizerId, type: 'organizer' },
//       })
//     }
//   } catch {}

//   return successResponse(res, 200, 'Call cancelled')
// })