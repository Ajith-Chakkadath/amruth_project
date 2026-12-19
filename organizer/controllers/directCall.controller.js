import DirectCall       from '../models/DirectCall.model.js'
import User             from '../../user/models/User.model.js'
import { DirectConversation, DirectMessage } from '../../user/models/DirectMessage.model.js'

import Organizer        from '../models/Organizer.model.js'
import { getIO }        from '../../config/socket.js'
import { createVideoSDKRoom, generateVideoSDKToken } from '../helper/videosdk.helper.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler     from '../../utils/asyncHandler.js'
import mongoose          from 'mongoose'

// Get caller from request (works for user or organizer middleware)
const getCaller = (req) => {
  const organizerId =
    req.organizer?._id ||
    req.organizer?.id

  const userId =
    req.user?._id ||
    req.user?.id

  if (organizerId) {
    return {
      callerId: organizerId,
      callerType: 'organizer'
    }
  }

  if (userId) {
    return {
      callerId: userId,
      callerType: 'user'
    }
  }

  throw new Error('Caller not found in request (auth failed)')
}
// Fetch profile for user or organizer
const getProfile = async (id, type) => {
  if (type === 'organizer') {
    const o = await Organizer.findById(id).select('name profileImage organizationName').lean()
    return { id: o?._id, name: o?.name || 'Organizer', profileImage: o?.profileImage || null }
  }
  const u = await User.findById(id).select('name profileImage').lean()
  return { id: u?._id, name: u?.name || 'User', profileImage: u?.profileImage || null }
}

// Verify receiver exists
const getReceiver = async (receiverId, receiverType) => {
  if (receiverType === 'organizer') {
    return Organizer.findById(receiverId).select('name profileImage').lean()
  }
  return User.findById(receiverId).select('name profileImage').lean()
}

// Format call for response
const formatCall = (call, token = null) => ({
  id            : call._id,
  roomId        : call.roomId,
  callType      : call.callType,
  status        : call.status,
  conversationId: call.conversationId || null,
  caller: {
    id          : call.callerId,
    type        : call.callerType,
    name        : call.callerName   || null,
    profileImage: call.callerImage  || null,
  },
  receiver: {
    id          : call.receiverId,
    type        : call.receiverType,
    name        : call.receiverName  || null,
    profileImage: call.receiverImage || null,
  },
  startedAt: call.startedAt || null,
  endedAt  : call.endedAt   || null,
  duration : call.duration  || 0,
  createdAt: call.createdAt,
  ...(token && { token }),
})


export const initiateDirectCall = asyncHandler(async (req, res) => {
  const { callerId, callerType } = getCaller(req)
  const { callType } = req.body
  const { conversationId } = req.params

  // ── Validate ─────────────────────────────
  if (!['video', 'audio'].includes(callType)) {
    return errorResponse(res, 400, 'callType must be "video" or "audio"')
  }

  if (!conversationId) {
    return errorResponse(res, 400, 'conversationId is required')
  }

  if (!callerId) {
    return errorResponse(res, 400, 'Caller ID missing')
  }

  // ── Get conversation (SOURCE OF TRUTH) ───
  const conversation = await DirectConversation.findOne({
    _id: conversationId,
    participants: callerId,
    isActive: true,
  })

  if (!conversation) {
    return errorResponse(res, 404, 'Conversation not found')
  }

  const me = String(callerId)

  // ── Get receiver from participants ───────
  const receiverId = conversation.participants.find(
    (p) => String(p) !== me
  )

  if (!receiverId) {
    return errorResponse(res, 400, 'Receiver not found in conversation')
  }

  if (String(receiverId) === me) {
    return errorResponse(res, 400, 'Cannot call yourself')
  }

  // ── Detect receiver type ─────────────────
  let receiverType = 'user'
  let receiver

  receiver = await User.findById(receiverId).select('name profileImage')

  if (!receiver) {
    receiver = await Organizer.findById(receiverId).select('name profileImage')
    receiverType = 'organizer'
  }

  if (!receiver) {
    return errorResponse(res, 404, 'Receiver not found')
  }

  // ── Check existing call ──────────────────
  const existing = await DirectCall.findOne({
    $or: [
      { callerId, receiverId, status: { $in: ['ringing', 'active'] } },
      { callerId: receiverId, receiverId: callerId, status: { $in: ['ringing', 'active'] } },
    ],
  })

  if (existing) {
    return errorResponse(res, 400, 'A call is already in progress with this person')
  }

  // ── Create VideoSDK room ─────────────────
  let videoSDKRoom
  try {
    videoSDKRoom = await createVideoSDKRoom()
  } catch (err) {
    console.error('[VideoSDK] Room creation failed:', err.message)
    return errorResponse(res, 500, 'Failed to create call room')
  }

  const callerProfile = await getProfile(callerId, callerType)
  const joinToken     = generateVideoSDKToken(callerType === 'organizer')

  // ── Save call ────────────────────────────
  const call = await DirectCall.create({
    roomId        : videoSDKRoom.roomId,
    callType,
    callerId,
    callerType,
    callerName    : callerProfile.name,
    callerImage   : callerProfile.profileImage,
    receiverId,
    receiverType,
    receiverName  : receiver.name,
    receiverImage : receiver.profileImage || null,
    conversationId,
    status        : 'ringing',
    startedAt     : new Date(),
  })

  // ── Socket emit ──────────────────────────
  try {
    const io = getIO()

    io.to(`user:${receiverId.toString()}`).emit('incoming_direct_call', {
      callId: call._id,
      roomId: videoSDKRoom.roomId,
      callType,
      conversationId,
      caller: {
        id: callerProfile.id,
        type: callerType,
        name: callerProfile.name,
        profileImage: callerProfile.profileImage,
      },
      status: 'ringing',
      createdAt: call.createdAt,
    })
  } catch (err) {
    console.error('[Socket] Call notification failed:', err.message)
  }

  return successResponse(res, 201, 'Call initiated', {
    call   : formatCall(call, joinToken),
    roomId : videoSDKRoom.roomId,
    token  : joinToken,
    callType,
  })
})


export const acceptDirectCall = asyncHandler(async (req, res) => {
  const { callerId: myId, callerType: myType } = getCaller(req)
  const { callId } = req.params

  const call = await DirectCall.findOne({
    _id       : callId,
    receiverId: myId,
    status    : { $in: ['ringing'] },
  })

  if (!call) return errorResponse(res, 404, 'Call not found or already ended')

  call.status    = 'active'
  call.startedAt = new Date()
  await call.save()

  const joinToken = generateVideoSDKToken(myType === 'organizer')

  // Notify caller that receiver accepted
  try {
    const io = getIO()
    io.to(`user:${call.callerId.toString()}`).emit('direct_call_accepted', {
      callId       : call._id,
      roomId       : call.roomId,
      callType     : call.callType,
      acceptedBy   : {
        id          : myId,
        type        : myType,
        name        : call.receiverName,
        profileImage: call.receiverImage,
      },
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Call accepted', {
    call    : formatCall(call, joinToken),
    roomId  : call.roomId,   // SAME room as caller
    token   : joinToken,     // receiver's own token
    callType: call.callType,
  })
})


export const declineDirectCall = asyncHandler(async (req, res) => {
  const { callerId: myId } = getCaller(req)
  const { callId } = req.params

  const call = await DirectCall.findOne({
    _id       : callId,
    receiverId: myId,
    status    : 'ringing',
  })
  if (!call) return errorResponse(res, 404, 'Call not found or already ended')

  call.status  = 'declined'
  call.endedAt = new Date()
  await call.save()

  // Notify caller
  try {
    const io = getIO()
    io.to(`user:${call.callerId.toString()}`).emit('direct_call_declined', {
      callId,
      declinedBy: {
        id          : myId,
        name        : call.receiverName,
        profileImage: call.receiverImage,
      },
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Call declined')
})


export const endDirectCall = asyncHandler(async (req, res) => {
  const { callerId: myId, callerType: myType } = getCaller(req)
  const { callId } = req.params

  const call = await DirectCall.findOne({
    _id   : callId,
    status: { $in: ['ringing', 'active'] },
    $or   : [
      { callerId: myId },
      { receiverId: myId },
    ],
  })
  if (!call) return errorResponse(res, 404, 'Call not found or already ended')

  const endedAt  = new Date()
  const duration = call.startedAt
    ? Math.floor((endedAt - new Date(call.startedAt)) / 1000)
    : 0

  call.status   = 'ended'
  call.endedAt  = endedAt
  call.duration = duration
  await call.save()

  // Notify the OTHER person to disconnect from VideoSDK
  const otherPersonId = call.callerId.toString() === myId.toString()
    ? call.receiverId.toString()
    : call.callerId.toString()

  try {
    const io = getIO()
    io.to(`user:${otherPersonId}`).emit('direct_call_ended', {
      callId,
      duration,
      roomId : call.roomId,
      endedBy: {
        id  : myId,
        type: myType,
      },
    })
    // Also emit to self (in case they have multiple tabs)
    io.to(`user:${myId.toString()}`).emit('direct_call_ended', {
      callId,
      duration,
      roomId: call.roomId,
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Call ended', { callId, duration, endedAt })
})


export const cancelDirectCall = asyncHandler(async (req, res) => {
  const { callerId: myId } = getCaller(req)
  const { callId } = req.params

  const call = await DirectCall.findOne({
    _id     : callId,
    callerId: myId,
    status  : 'ringing',
  })
  if (!call) return errorResponse(res, 404, 'Call not found or cannot be cancelled')

  call.status  = 'cancelled'
  call.endedAt = new Date()
  await call.save()

  // Tell receiver to dismiss incoming call screen
  try {
    const io = getIO()
    io.to(`user:${call.receiverId.toString()}`).emit('direct_call_cancelled', {
      callId,
      cancelledBy: { id: myId, name: call.callerName },
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Call cancelled')
})


export const getDirectCallHistory = asyncHandler(async (req, res) => {
  const { callerId: myId } = getCaller(req)
  const { conversationId, page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const query = {
    $or: [{ callerId: myId }, { receiverId: myId }],
  }

  if (conversationId) query.conversationId = conversationId

  const [calls, total] = await Promise.all([
    DirectCall.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    DirectCall.countDocuments(query),
  ])

  return successResponse(res, 200, 'Call history fetched', {
    calls: calls.map((c) => formatCall(c)),
    pagination: {
      total,
      page      : Number(page),
      limit     : Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore   : Number(page) * Number(limit) < total,
    },
  })
})

export const getMissedCallsCount = asyncHandler(async (req, res) => {
  const { callerId: myId } = getCaller(req)

  const missedCount = await DirectCall.countDocuments({
    receiverId: myId,
    status    : { $in: ['missed', 'cancelled'] },
    // Add a 'seenAt' field in a real app to track unseen missed calls
  })

  return successResponse(res, 200, 'Missed calls count fetched', { missedCount })
})
