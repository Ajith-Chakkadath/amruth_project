// import { Server } from 'socket.io'
// import { verifyAccessToken } from '../utils/jwt.js'

// // ─────────────────────────────────────────────────────────────
// // Lazy imports — avoids circular dependency issues
// // socket.js is in: backend/config/socket.js
// // models are in:   backend/user/models/
// // ─────────────────────────────────────────────────────────────
// let SupportTicket, SupportMessage, Community, CommunityMessage

// const loadModels = async () => {
//   if (!SupportTicket) {
//     const m      = await import('../user/models/Support.model.js')
//     SupportTicket  = m.SupportTicket
//     SupportMessage = m.SupportMessage
//   }
//   if (!Community) {
//     const m    = await import('../user/models/Community.model.js')
//     Community  = m.default
//   }
//   if (!CommunityMessage) {
//     const m          = await import('../user/models/CommunityMessage.model.js')
//     CommunityMessage = m.default
//   }
// }

// let io = null

// export const initSocket = (httpServer) => {
//   io = new Server(httpServer, {
//     cors: { origin: process.env.CLIENT_URL || '*', credentials: true },
//   })

//   // Auth middleware
//   io.use(async (socket, next) => {
//     try {
//       const token =
//         socket.handshake.auth?.token ||
//         socket.handshake.headers?.authorization?.split(' ')[1]
//       if (!token) return next(new Error('Authentication token missing'))
//       const decoded = verifyAccessToken(token)
//       socket.user   = decoded
//       next()
//     } catch {
//       next(new Error('Invalid or expired token'))
//     }
//   })

//   io.on('connection', async (socket) => {
//     await loadModels()

//     const { id: userId, role } = socket.user
//     console.log(`[SOCKET] Connected: ${userId} (${role})`)

//     socket.join(`user:${userId}`)
//     if (role === 'admin') socket.join('admin')

//     // ═══════════════════════════════════════════════════════
//     // SUPPORT CHAT EVENTS
//     // ═══════════════════════════════════════════════════════

//     socket.on('join_chat', async ({ ticketId }) => {
//       try {
//         const ticket = await SupportTicket.findById(ticketId)
//         if (!ticket) return socket.emit('error', { message: 'Chat not found' })
//         const isOwner = ticket.userId.toString() === userId
//         const isAdmin = role === 'admin'
//         if (!isOwner && !isAdmin) return socket.emit('error', { message: 'Access denied' })
//         socket.join(`chat:${ticketId}`)
//         const unreadField = isAdmin ? 'unreadByAdmin' : 'unreadByUser'
//         await Promise.all([
//           SupportMessage.updateMany(
//             { ticketId, senderType: isAdmin ? 'user' : 'support', isRead: false },
//             { $set: { isRead: true, readAt: new Date() } }
//           ),
//           SupportTicket.findByIdAndUpdate(ticketId, { $set: { [unreadField]: 0 } }),
//         ])
//         socket.emit('joined_chat', { ticketId, status: ticket.status, isAgentOnline: ticket.isAgentOnline })
//       } catch (err) {
//         console.error('[SOCKET] join_chat error:', err.message)
//         socket.emit('error', { message: 'Failed to join chat' })
//       }
//     })

//     socket.on('send_message', async ({ ticketId, text }) => {
//       try {
//         if (!text?.trim()) return socket.emit('error', { message: 'Message cannot be empty' })
//         if (text.trim().length > 2000) return socket.emit('error', { message: 'Message too long' })
//         const ticket = await SupportTicket.findById(ticketId)
//         if (!ticket) return socket.emit('error', { message: 'Chat not found' })
//         if (ticket.status === 'closed') return socket.emit('error', { message: 'This chat is closed' })
//         const isAdmin     = role === 'admin'
//         const senderType  = isAdmin ? 'support' : 'user'
//         const unreadField = isAdmin ? 'unreadByUser' : 'unreadByAdmin'
//         const message = await SupportMessage.create({ ticketId, senderType, senderId: userId, text: text.trim(), isRead: false })
//         await SupportTicket.findByIdAndUpdate(ticketId, {
//           $inc: { totalMessages: 1, [unreadField]: 1 },
//           $set: { lastMessage: { text: text.trim().slice(0, 100), sender: senderType, createdAt: message.createdAt }, status: ticket.status === 'pending' ? 'open' : ticket.status },
//         })
//         const payload = { id: message._id, ticketId, senderType, senderId: userId, text: message.text, createdAt: message.createdAt, isRead: false }
//         io.to(`chat:${ticketId}`).emit('new_message', payload)
//         if (isAdmin) {
//           io.to(`user:${ticket.userId}`).emit('message_notification', { ticketId, message: payload })
//         } else {
//           if (ticket.assignedTo) io.to(`user:${ticket.assignedTo}`).emit('message_notification', { ticketId, message: payload })
//           else io.to('admin').emit('new_ticket_message', { ticketId, message: payload })
//         }
//       } catch (err) {
//         console.error('[SOCKET] send_message error:', err.message)
//         socket.emit('error', { message: 'Failed to send message' })
//       }
//     })

//     socket.on('typing', ({ ticketId, isTyping }) => {
//       socket.to(`chat:${ticketId}`).emit('user_typing', { ticketId, userId, role, isTyping })
//     })

//     socket.on('leave_chat', ({ ticketId }) => {
//       socket.leave(`chat:${ticketId}`)
//     })

//     // ═══════════════════════════════════════════════════════
//     // COMMUNITY CHAT EVENTS
//     // Handles: text, image (already uploaded), audio (already uploaded)
//     // Image/Audio are uploaded via REST first, then broadcasted here
//     // ═══════════════════════════════════════════════════════

//     // join_community — join community chat room
//     socket.on('join_community', async ({ communityId }) => {
//       try {
//         const community = await Community.findOne({
//           _id          : communityId,
//           'members.user': userId,
//           isActive     : true,
//         })
//         if (!community) return socket.emit('error', { message: 'Community not found or access denied' })

//         socket.join(`community:${communityId}`)
//         console.log(`[SOCKET] ${userId} joined community:${communityId}`)

//         await Community.findByIdAndUpdate(communityId, {
//           $set: { [`unreadCounts.${userId}`]: 0 },
//         })

//         socket.emit('joined_community', {
//           communityId,
//           title      : community.title,
//           memberCount: community.memberCount,
//         })
//       } catch (err) {
//         console.error('[SOCKET] join_community error:', err.message)
//         socket.emit('error', { message: 'Failed to join community' })
//       }
//     })

//     // send_community_message — text only via socket
//     // Images and audio are sent via REST endpoints then auto-broadcasted
//     socket.on('send_community_message', async ({ communityId, text }) => {
//       try {
//         if (!text?.trim())             return socket.emit('error', { message: 'Message cannot be empty' })
//         if (text.trim().length > 2000) return socket.emit('error', { message: 'Message too long' })

//         const community = await Community.findOne({
//           _id          : communityId,
//           'members.user': userId,
//           isActive     : true,
//         })
//         if (!community) return socket.emit('error', { message: 'Community not found or access denied' })

//         const message = await CommunityMessage.create({
//           communityId,
//           sender     : userId,
//           messageType: 'text',
//           text       : text.trim(),
//           readBy     : [userId],
//         })

//         const populated = await CommunityMessage.findById(message._id)
//           .populate('sender', 'name profileImage')
//           .lean()

//         // Update last message + unread counts
//         const otherMembers = community.members
//           .filter((m) => m.user.toString() !== userId.toString())
//           .map((m) => m.user.toString())

//         const unreadUpdate = {}
//         otherMembers.forEach((memberId) => {
//           unreadUpdate[`unreadCounts.${memberId}`] =
//             (community.unreadCounts?.get?.(memberId) || 0) + 1
//         })

//         await Community.findByIdAndUpdate(communityId, {
//           $inc: { messageCount: 1 },
//           $set: {
//             lastMessage: { text: text.trim().slice(0, 100), sender: userId, createdAt: message.createdAt },
//             ...unreadUpdate,
//           },
//         })

//         const payload = {
//           id         : populated._id,
//           communityId,
//           messageType: 'text',
//           sender     : {
//             id          : populated.sender._id,
//             name        : populated.sender.name,
//             profileImage: populated.sender.profileImage || null,
//           },
//           text      : populated.text,
//           attachment: null,
//           createdAt : populated.createdAt,
//         }

//         io.to(`community:${communityId}`).emit('new_community_message', payload)
//         console.log(`[SOCKET] Community text message in ${communityId} by ${userId}`)
//       } catch (err) {
//         console.error('[SOCKET] send_community_message error:', err.message)
//         socket.emit('error', { message: 'Failed to send message' })
//       }
//     })

//     // community_typing — typing indicator
//     socket.on('community_typing', ({ communityId, isTyping }) => {
//       socket.to(`community:${communityId}`).emit('community_user_typing', {
//         communityId, userId, isTyping,
//       })
//     })

//     // leave_community_room — leave chat room (not the community itself)
//     socket.on('leave_community_room', ({ communityId }) => {
//       socket.leave(`community:${communityId}`)
//       console.log(`[SOCKET] ${userId} left community:${communityId}`)
//     })

//     // disconnect
//     socket.on('disconnect', () => {
//       console.log(`[SOCKET] Disconnected: ${userId}`)
//     })
//   })

//   return io
// }

// export const getIO = () => {
//   if (!io) throw new Error('Socket.IO not initialized. Call initSocket() first.')
//   return io
// }


import { Server } from 'socket.io'
import { verifyAccessToken } from '../utils/jwt.js'
import { isAllowedOrigin } from '../utils/cors.js'

// ─────────────────────────────────────────────────────────────
// Lazy imports — avoids circular dependency issues
// socket.js is in: backend/config/socket.js
// models are in:   backend/user/models/
// ─────────────────────────────────────────────────────────────
let SupportTicket, SupportMessage, Community, CommunityMessage, CommunityCall

const loadModels = async () => {
  if (!SupportTicket) {
    const ticketModule = await import('../user/models/SupportTicket.model.js')
    const messageModule = await import('../user/models/SupportMessage.model.js')
    SupportTicket = ticketModule.default
    SupportMessage = messageModule.default
  }
  if (!Community) {
    const m   = await import('../user/models/Community.model.js')
    Community = m.default
  }
  if (!CommunityMessage) {
    const m          = await import('../user/models/CommunityMessage.model.js')
    CommunityMessage = m.default
  }
  // ── NEW: call model ──────────────────────────────────────
  if (!CommunityCall) {
    const m        = await import('../user/models/CommunityCall.model.js')
    CommunityCall  = m.default
  }
}

let io = null

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: (origin, callback) => callback(null, isAllowedOrigin(origin)),
      credentials: true,
    },
  })

  // Auth middleware
  io.use(async (socket, next) => {
    try {
      const token =
        socket.handshake.auth?.token ||
        socket.handshake.headers?.authorization?.split(' ')[1]
      if (!token) return next(new Error('Authentication token missing'))
      const decoded = verifyAccessToken(token)
      socket.user   = decoded
      next()
    } catch {
      next(new Error('Invalid or expired token'))
    }
  })

  const modelsReady = loadModels()

  io.on('connection', async (socket) => {
    try {
      await modelsReady
    } catch (error) {
      console.error('[SOCKET] Model initialization failed:', error.message)
      socket.disconnect(true)
      return
    }

    const { id: userId, role } = socket.user
    const isAdmin = socket.user?.type === 'admin' || role === 'admin'

    socket.join(`user:${userId}`)
    if (isAdmin) socket.join('admin')

    // ═══════════════════════════════════════════════════════
    // SUPPORT CHAT EVENTS (unchanged)
    // ═══════════════════════════════════════════════════════

    socket.on('join_chat', async ({ ticketId }) => {
      try {
        const ticket = await SupportTicket.findById(ticketId)
        if (!ticket) return socket.emit('error', { message: 'Chat not found' })
        const isOwner = ticket.userId.toString() === userId
        if (!isOwner && !isAdmin) return socket.emit('error', { message: 'Access denied' })
        socket.join(`chat:${ticketId}`)
        const unreadField = isAdmin ? 'unreadByAdmin' : 'unreadByUser'
        await Promise.all([
          SupportMessage.updateMany(
            { ticketId, senderType: isAdmin ? 'user' : 'support', isRead: false },
            { $set: { isRead: true, readAt: new Date() } }
          ),
          SupportTicket.findByIdAndUpdate(ticketId, { $set: { [unreadField]: 0 } }),
        ])
        socket.emit('joined_chat', {
          ticketId,
          status       : ticket.status,
          isAgentOnline: ticket.isAgentOnline,
        })
      } catch (err) {
        console.error('[SOCKET] join_chat error:', err.message)
        socket.emit('error', { message: 'Failed to join chat' })
      }
    })

    socket.on('send_message', async ({ ticketId, text }) => {
      try {
        if (!text?.trim())             return socket.emit('error', { message: 'Message cannot be empty' })
        if (text.trim().length > 2000) return socket.emit('error', { message: 'Message too long' })
        const ticket = await SupportTicket.findById(ticketId)
        if (!ticket)                          return socket.emit('error', { message: 'Chat not found' })
        if (ticket.status === 'closed')       return socket.emit('error', { message: 'This chat is closed' })
        const isAdmin     = socket.user?.type === 'admin' || role === 'admin'
        const isOwner     = ticket.userId.toString() === userId.toString()
        if (!isOwner && !isAdmin) return socket.emit('error', { message: 'Access denied' })
        const senderType  = isAdmin ? 'support' : 'user'
        const unreadField = isAdmin ? 'unreadByUser' : 'unreadByAdmin'
        const message = await SupportMessage.create({
          ticketId, senderType, senderId: userId, text: text.trim(), isRead: false,
        })
        await SupportTicket.findByIdAndUpdate(ticketId, {
          $inc: { totalMessages: 1, [unreadField]: 1 },
          $set: {
            lastMessage: {
              text     : text.trim().slice(0, 100),
              sender   : senderType,
              createdAt: message.createdAt,
            },
            status: ticket.status === 'pending' ? 'open' : ticket.status,
          },
        })
        const payload = {
          id        : message._id,
          ticketId,
          senderType,
          senderId  : userId,
          text      : message.text,
          createdAt : message.createdAt,
          isRead    : false,
        }
        io.to(`chat:${ticketId}`).emit('new_message', payload)
        if (isAdmin) {
          io.to(`user:${ticket.userId}`).emit('message_notification', { ticketId, message: payload })
        } else {
          if (ticket.assignedTo) {
            io.to(`user:${ticket.assignedTo}`).emit('message_notification', { ticketId, message: payload })
          } else {
            io.to('admin').emit('new_ticket_message', { ticketId, message: payload })
          }
        }
      } catch (err) {
        console.error('[SOCKET] send_message error:', err.message)
        socket.emit('error', { message: 'Failed to send message' })
      }
    })

    socket.on('typing', async ({ ticketId, isTyping }) => {
      const ticket = await SupportTicket.findById(ticketId).select('userId assignedTo')
      if (!ticket) return socket.emit('error', { message: 'Chat not found' })
      if (ticket.userId.toString() !== userId.toString() && !isAdmin) {
        return socket.emit('error', { message: 'Access denied' })
      }
      socket.to(`chat:${ticketId}`).emit('user_typing', { ticketId, userId, role, isTyping })
    })

    socket.on('leave_chat', ({ ticketId }) => {
      socket.leave(`chat:${ticketId}`)
    })

    // ═══════════════════════════════════════════════════════
    // COMMUNITY CHAT EVENTS (unchanged)
    // ═══════════════════════════════════════════════════════

    socket.on('join_community', async ({ communityId }) => {
      try {
        const community = await Community.findOne({
          _id          : communityId,
          'members.user': userId,
          isActive     : true,
        })
        if (!community) return socket.emit('error', { message: 'Community not found or access denied' })

        socket.join(`community:${communityId}`)

        await Community.findByIdAndUpdate(communityId, {
          $set: { [`unreadCounts.${userId}`]: 0 },
        })

        socket.emit('joined_community', {
          communityId,
          title      : community.title,
          memberCount: community.memberCount,
        })
      } catch (err) {
        console.error('[SOCKET] join_community error:', err.message)
        socket.emit('error', { message: 'Failed to join community' })
      }
    })

    socket.on('send_community_message', async ({ communityId, text }) => {
      try {
        if (!text?.trim())             return socket.emit('error', { message: 'Message cannot be empty' })
        if (text.trim().length > 2000) return socket.emit('error', { message: 'Message too long' })

        const community = await Community.findOne({
          _id          : communityId,
          'members.user': userId,
          isActive     : true,
        })
        if (!community) return socket.emit('error', { message: 'Community not found or access denied' })

        const message = await CommunityMessage.create({
          communityId,
          sender     : userId,
          messageType: 'text',
          text       : text.trim(),
          readBy     : [userId],
        })

        const populated = await CommunityMessage.findById(message._id)
          .populate('sender', 'name profileImage')
          .lean()

        const otherMembers = community.members
          .filter((m) => m.user.toString() !== userId.toString())
          .map((m) => m.user.toString())

        const unreadUpdate = {}
        otherMembers.forEach((memberId) => {
          unreadUpdate[`unreadCounts.${memberId}`] =
            (community.unreadCounts?.get?.(memberId) || 0) + 1
        })

        await Community.findByIdAndUpdate(communityId, {
          $inc: { messageCount: 1 },
          $set: {
            lastMessage: {
              text     : text.trim().slice(0, 100),
              sender   : userId,
              createdAt: message.createdAt,
            },
            ...unreadUpdate,
          },
        })

        const payload = {
          id         : populated._id,
          communityId,
          messageType: 'text',
          sender     : {
            id          : populated.sender._id,
            name        : populated.sender.name,
            profileImage: populated.sender.profileImage || null,
          },
          text      : populated.text,
          attachment: null,
          createdAt : populated.createdAt,
        }

        io.to(`community:${communityId}`).emit('new_community_message', payload)
      } catch (err) {
        console.error('[SOCKET] send_community_message error:', err.message)
        socket.emit('error', { message: 'Failed to send message' })
      }
    })

    socket.on('community_typing', ({ communityId, isTyping }) => {
      socket.to(`community:${communityId}`).emit('community_user_typing', {
        communityId, userId, isTyping,
      })
    })

    socket.on('leave_community_room', ({ communityId }) => {
      socket.leave(`community:${communityId}`)
    })

    // ═══════════════════════════════════════════════════════
    // VIDEO / AUDIO CALL EVENTS  ← NEW
    //
    // Flow:
    //   1. REST: POST /community/:id/calls       → initiates call
    //      → server emits incoming_call via io.to('user:xxx')
    //   2. REST: POST /community/:id/calls/:id/accept → accept
    //      → returns roomId + VideoSDK token
    //   3. Client: join_call_room               → join Socket.IO room
    //   4. Client: joins VideoSDK room using roomId + token
    //   5. REST: POST /community/:id/calls/:id/end → end call
    //      → server emits call_ended
    //   6. Client: leaves VideoSDK room on call_ended event
    // ═══════════════════════════════════════════════════════

    // ── JOIN CALL SOCKET ROOM ─────────────────────────────
    // Call AFTER getting roomId from REST accept/initiate
    // Puts user in call:callId room for real-time call events
    //
    // Client emits: { communityId, callId }
    socket.on('join_call_room', async ({ communityId, callId }) => {
      try {
        // Verify user is a member of this community
        const community = await Community.findOne({
          _id          : communityId,
          'members.user': userId,
          isActive     : true,
        })
        if (!community) return socket.emit('error', { message: 'Community not found or access denied' })

        // Verify call exists and is active/ringing
        const call = await CommunityCall.findOne({
          _id        : callId,
          communityId,
          status     : { $in: ['ringing', 'active'] },
        })
        if (!call) return socket.emit('error', { message: 'Call not found or already ended' })

        socket.join(`call:${callId}`)
        socket.join(`community:${communityId}`)

        socket.emit('joined_call_room', {
          callId,
          roomId  : call.roomId,
          callType: call.callType,
          status  : call.status,
          participantCount: call.participants.length,
        })

        // Notify others in the call that this user joined
        socket.to(`call:${callId}`).emit('call_participant_joined', {
          callId,
          communityId,
          userId,
          participantCount: call.participants.length,
        })

      } catch (err) {
        console.error('[SOCKET] join_call_room error:', err.message)
        socket.emit('error', { message: 'Failed to join call room' })
      }
    })

    // ── LEAVE CALL SOCKET ROOM ────────────────────────────
    // Called when user leaves the call screen (but call may still be active)
    //
    // Client emits: { callId, communityId }
    socket.on('leave_call_room', ({ callId, communityId }) => {
      socket.leave(`call:${callId}`)

      // Notify others this person left the call view
      socket.to(`call:${callId}`).emit('call_participant_left_room', {
        callId,
        communityId,
        userId,
      })

    })

    // ── CANCEL CALL (initiator cancels before anyone answers) ─
    // Client emits: { callId, communityId }
    socket.on('cancel_call', async ({ callId, communityId }) => {
      try {
        const call = await CommunityCall.findOne({
          _id      : callId,
          communityId,
          initiator: userId,
          status   : 'ringing',
        })

        if (!call) return socket.emit('error', { message: 'Call not found or cannot be cancelled' })

        // Mark as missed (no one answered)
        call.status  = 'missed'
        call.endedAt = new Date()
        await call.save()

        // Notify all community members to dismiss incoming call screen
        io.to(`community:${communityId}`).emit('call_cancelled', {
          callId,
          communityId,
          cancelledBy: userId,
        })

      } catch (err) {
        console.error('[SOCKET] cancel_call error:', err.message)
        socket.emit('error', { message: 'Failed to cancel call' })
      }
    })

    // ── SPEAKING INDICATOR ────────────────────────────────
    // Shows speaking animation around participant avatar
    //
    // Client emits: { callId, isSpeaking: true|false }
    socket.on('call_speaking', ({ callId, isSpeaking }) => {
      socket.to(`call:${callId}`).emit('participant_speaking', {
        callId,
        userId,
        isSpeaking,
      })
    })

    // ── CAMERA TOGGLE ─────────────────────────────────────
    // Notify others when user turns camera on/off
    //
    // Client emits: { callId, cameraOn: true|false }
    socket.on('call_camera_toggle', ({ callId, cameraOn }) => {
      socket.to(`call:${callId}`).emit('participant_camera_toggle', {
        callId,
        userId,
        cameraOn,
      })
    })

    // ── MIC TOGGLE ───────────────────────────────────────
    // Notify others when user mutes/unmutes mic
    //
    // Client emits: { callId, micOn: true|false }
    socket.on('call_mic_toggle', ({ callId, micOn }) => {
      socket.to(`call:${callId}`).emit('participant_mic_toggle', {
        callId,
        userId,
        micOn,
      })
    })

    // ── SCREEN SHARE TOGGLE ───────────────────────────────
    // Notify others when user starts/stops screen share
    //
    // Client emits: { callId, isSharing: true|false }
    socket.on('call_screen_share', ({ callId, isSharing }) => {
      socket.to(`call:${callId}`).emit('participant_screen_share', {
        callId,
        userId,
        isSharing,
      })
    })

    // ════════════════════════════════════════════════════════
    // DISCONNECT
    // ════════════════════════════════════════════════════════
    socket.on('disconnect', async () => {

      // ── Auto-handle if user disconnects during active call ─
      // Mark them as left in DB (non-blocking)
      try {
        // Find any active call where this user is a participant
        const activeCall = await CommunityCall.findOne({
          'participants.user': userId,
          status             : { $in: ['ringing', 'active'] },
        })

        if (activeCall) {
          const participant = activeCall.participants.find(
            (p) => p.user.toString() === userId.toString()
          )
          if (participant && !participant.leftAt) {
            participant.leftAt = new Date()
            await activeCall.save()

            // Notify remaining call participants
            io.to(`call:${activeCall._id}`).emit('call_participant_disconnected', {
              callId : activeCall._id,
              userId,
            })
          }
        }
      } catch { /* Non-critical — ignore */ }
    })
  })

  return io
}

export const getIO = () => {
  if (!io) throw new Error('Socket.IO not initialized. Call initSocket() first.')
  return io
}
