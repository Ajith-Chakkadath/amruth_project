import { DirectConversation, DirectMessage } from '../../user/models/DirectMessage.model.js'
import User            from '../../user/models/User.model.js'
import Organizer       from '../models/Organizer.model.js'
import { getIO }       from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler    from '../../utils/asyncHandler.js'
import { uploadImageToS3,uploadAudioToS3 } from '../../config/s3.js'
import { createNotification, NotificationTemplates } from '../../user/handlers/notification.handler.js'

// ─────────────────────────────────────────────────────────────
// NOTE: No new models needed.
// Reuses DirectConversation + DirectMessage from user module.
// Organizer is stored as a participant in the conversation —
// same as a user, identified by organizerId.
// ─────────────────────────────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// HELPER: format conversation for Message list screen
// Shows: avatar, name, last message preview, time, unread count
// ─────────────────────────────────────────────────────────────
const formatConversation = (conv, organizerId) => {
  // Other participant (user side)
  const other = conv.participants.find(
    (p) => p._id?.toString() !== organizerId.toString()
  )
  return {
    id         : conv._id,
    participant: {
      id          : other?._id,
      name        : other?.name         || null,
      profileImage: other?.profileImage || null,
      isOnline    : other?.isOnline     || false,
    },
    lastMessage: conv.lastMessage?.text
      ? {
          text     : conv.lastMessage.text,
          type     : conv.lastMessage.type || 'text',
          sender   : conv.lastMessage.sender,
          createdAt: conv.lastMessage.createdAt,
        }
      : null,
    unreadCount: conv.unreadCounts?.get?.(organizerId.toString()) || 0,
    updatedAt  : conv.updatedAt,
  }
}

// ─────────────────────────────────────────────────────────────
// HELPER: format message bubble for chat screen
// ─────────────────────────────────────────────────────────────
const formatMessage = (msg) => ({
  id         : msg._id,
  messageType: msg.messageType,
  sender     : msg.sender?._id || msg.sender,
  text       : msg.text        || null,
  attachment : msg.attachment?.url
    ? {
        url     : msg.attachment.url,
        filename: msg.attachment.filename || null,
        mimeType: msg.attachment.mimeType || null,
        size    : msg.attachment.size     || null,
        duration: msg.attachment.duration || null,
      }
    : null,
  isRead   : msg.isRead,
  isDeleted: msg.isDeleted,
  createdAt: msg.createdAt,
})

// ─────────────────────────────────────────────────────────────
// HELPER: update conversation last message + unread
// ─────────────────────────────────────────────────────────────
const updateConversationMeta = async (conversation, senderId, previewText, type, createdAt) => {
  const otherParticipantId = conversation.participants.find(
    (p) => p.toString() !== senderId.toString()
  )?.toString()

  await DirectConversation.findByIdAndUpdate(conversation._id, {
    $set: {
      lastMessage: {
        text     : previewText.slice(0, 100),
        sender   : senderId,
        createdAt,
        type,
      },
      [`unreadCounts.${otherParticipantId}`]:
        (conversation.unreadCounts?.get?.(otherParticipantId) || 0) + 1,
    },
  })

  return otherParticipantId
}

// ═════════════════════════════════════════════════════════════
// 1. GET ALL CONVERSATIONS
//    Screen: Message screen — list with search bar
//    Shows: avatar, name, last message preview, time, unread
//
//    GET /api/organizer/messages?page=1&limit=20&search=keyword
// ═════════════════════════════════════════════════════════════
export const getConversations = asyncHandler(async (req, res) => {
  const organizerId             = req.organizer.id
  const { page = 1, limit = 20, search } = req.query
  const skip                    = (Number(page) - 1) * Number(limit)

  const [conversations, total] = await Promise.all([
    DirectConversation.find({ participants: organizerId, isActive: true })
      .populate('participants', 'name profileImage isOnline')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    DirectConversation.countDocuments({ participants: organizerId, isActive: true }),
  ])

  let formatted = conversations.map((c) => formatConversation(c, organizerId))

  // Search filter by participant name (search bar on screen)
  if (search?.trim()) {
    formatted = formatted.filter((c) =>
      c.participant.name?.toLowerCase().includes(search.trim().toLowerCase())
    )
  }

  // Total unread — drives message icon badge
  const totalUnread = formatted.reduce((sum, c) => sum + c.unreadCount, 0)

  return successResponse(res, 200, 'Conversations fetched', {
    totalUnread,
    conversations: formatted,
    pagination   : {
      total,
      page      : Number(page),
      limit     : Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore   : Number(page) * Number(limit) < total,
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 2. GET OR CREATE CONVERSATION WITH A USER
//    Called when organizer taps Message on attendee profile
//    or taps a user from attendees list
//
//    POST /api/organizer/messages/conversation/:userId
// ═════════════════════════════════════════════════════════════
export const getOrCreateConversation = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const targetUserId = req.params.userId

  // Verify target user exists
  const targetUser = await User.findById(targetUserId).select('name profileImage isOnline')
  if (!targetUser) return errorResponse(res, 404, 'User not found')

  // Find existing or create new conversation
  let conversation = await DirectConversation.findOne({
    participants: { $all: [organizerId, targetUserId] },
    isActive    : true,
  }).populate('participants', 'name profileImage isOnline')

  if (!conversation) {
    conversation = await DirectConversation.create({
      participants: [organizerId, targetUserId],
      isActive    : true,
    })
    conversation = await DirectConversation.findById(conversation._id)
      .populate('participants', 'name profileImage isOnline')
      .lean()
  }

  return successResponse(res, 200, 'Conversation ready', {
    conversation: formatConversation(conversation, organizerId),
  })
})

// ═════════════════════════════════════════════════════════════
// 3. GET MESSAGES IN CONVERSATION (paginated)
//    Screen: Chat screen — Jenny Wilson, Online status, bubbles
//
//    GET /api/organizer/messages/:conversationId?page=1&limit=30
// ═════════════════════════════════════════════════════════════
export const getMessages = asyncHandler(async (req, res) => {
  const organizerId    = req.organizer.id
  const conversationId = req.params.conversationId
  const { page = 1, limit = 30 } = req.query
  const skip           = (Number(page) - 1) * Number(limit)

  // Verify organizer is a participant
  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: organizerId,
    isActive    : true,
  }).populate('participants', 'name profileImage isOnline')

  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  const [messages, total] = await Promise.all([
    DirectMessage.find({ conversationId, isDeleted: false })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    DirectMessage.countDocuments({ conversationId, isDeleted: false }),
  ])

  // Get other participant (user side)
  const otherParticipant = conversation.participants.find(
    (p) => p._id.toString() !== organizerId.toString()
  )

  // Auto-mark other participant's messages as read
  if (otherParticipant) {
    await Promise.all([
      DirectMessage.updateMany(
        { conversationId, sender: otherParticipant._id, isRead: false },
        { $set: { isRead: true, readAt: new Date() } }
      ),
      DirectConversation.findByIdAndUpdate(conversationId, {
        $set: { [`unreadCounts.${organizerId}`]: 0 },
      }),
    ])
  }

  return successResponse(res, 200, 'Messages fetched', {
    // Chat header — participant name + Online status
    participant: {
      id          : otherParticipant?._id,
      name        : otherParticipant?.name         || null,
      profileImage: otherParticipant?.profileImage || null,
      isOnline    : otherParticipant?.isOnline     || false,
    },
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
// 4. SEND TEXT MESSAGE
//    Screen: Chat — "Type Something...." input + send icon
//
//    POST /api/organizer/messages/:conversationId
//    Body: { text }
// ═════════════════════════════════════════════════════════════
export const sendMessage = asyncHandler(async (req, res) => {
  const organizerId    = req.organizer.id
  const conversationId = req.params.conversationId
  const { text }       = req.body

  if (!text?.trim())             return errorResponse(res, 400, 'Message is required')
  if (text.trim().length > 2000) return errorResponse(res, 400, 'Message too long (max 2000 characters)')

  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: organizerId,
    isActive    : true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  const message = await DirectMessage.create({
    conversationId,
    sender     : organizerId,
    messageType: 'text',
    text       : text.trim(),
    isRead     : false,
  })

  const otherParticipantId = await updateConversationMeta(
    conversation, organizerId, text.trim(), 'text', message.createdAt
  )

  const payload = formatMessage(message)

  // Real-time delivery via Socket.IO
  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherParticipantId}`).emit('dm_notification', {
      conversationId,
      senderId: organizerId,
      senderType: 'organizer',
      text: text.trim(),
    })
  } catch { /* Socket not critical */ }

  // Create in-app notification for recipient
  const organizer = await Organizer.findById(organizerId).select('name')
  if (organizer) {
    await createNotification({
      userId  : otherParticipantId,
      ...NotificationTemplates.newMessage(organizer.name),
      refId   : conversationId,
      refType : 'Message',
      data    : { conversationId, senderId: organizerId, senderType: 'organizer' },
    }).catch(() => {}) // non-critical
  }

  return successResponse(res, 201, 'Message sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 5. SEND IMAGE MESSAGE
//    Screen: Chat — attachment/image icon
//
//    POST /api/organizer/messages/:conversationId/image
//    Form-data: image (file, max 10MB) + caption? (text)
// ═════════════════════════════════════════════════════════════
export const sendImageMessage = asyncHandler(async (req, res) => {
  const organizerId    = req.organizer.id
  const conversationId = req.params.conversationId

  if (!req.file) return errorResponse(res, 400, 'Image file is required')

  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: organizerId,
    isActive    : true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  // Upload to S3 using your existing uploadImageToS3
  const uploaded = await uploadImageToS3(req.file, { folder: 'messages/images' })

  const message = await DirectMessage.create({
    conversationId,
    sender     : organizerId,
    messageType: 'image',
    text       : req.body?.caption?.trim() || null,
    attachment : {
      url     : uploaded.url,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size    : req.file.size,
    },
    isRead: false,
  })

  const otherParticipantId = await updateConversationMeta(
    conversation, organizerId, '📷 Image', 'image', message.createdAt
  )

  const payload = formatMessage(message)

  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherParticipantId}`).emit('dm_notification', {
      conversationId, senderId: organizerId, senderType: 'organizer', text: '📷 Image',
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 201, 'Image sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 6. SEND AUDIO MESSAGE
//    POST /api/organizer/messages/:conversationId/audio
//    Form-data: audio (file, max 25MB) + duration? (seconds)
// ═════════════════════════════════════════════════════════════
export const sendAudioMessage = asyncHandler(async (req, res) => {
  const organizerId    = req.organizer.id
  const conversationId = req.params.conversationId

  if (!req.file) return errorResponse(res, 400, 'Audio file is required')

  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: organizerId,
    isActive    : true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  // Upload using your existing uploadAudioToS3 (handles audio too)
  const uploaded = await uploadAudioToS3(req.file, { folder: 'messages/audio' })

  const message = await DirectMessage.create({
    conversationId,
    sender     : organizerId,
    messageType: 'audio',
    text       : null,
    attachment : {
      url     : uploaded.url,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      size    : req.file.size,
      duration: req.body?.duration ? Number(req.body.duration) : null,
    },
    isRead: false,
  })

  const otherParticipantId = await updateConversationMeta(
    conversation, organizerId, '🎵 Audio', 'audio', message.createdAt
  )

  const payload = formatMessage(message)

  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherParticipantId}`).emit('dm_notification', {
      conversationId, senderId: organizerId, senderType: 'organizer', text: '🎵 Audio',
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 201, 'Audio sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 7. DELETE MESSAGE (own messages only)
//    DELETE /api/organizer/messages/:conversationId/:messageId
// ═════════════════════════════════════════════════════════════
export const deleteMessage = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { conversationId, messageId } = req.params

  const conversation = await DirectConversation.findOne({
    _id: conversationId,
    participants: organizerId,
    isActive: true,
  }).select('_id')

  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  const message = await DirectMessage.findOne({
    _id: messageId,
    conversationId,
    sender: organizerId,
    isDeleted: false,
  })

  if (!message) return errorResponse(res, 404, 'Message not found')

  message.isDeleted = true
  await message.save()

  try {
    getIO().to(`dm:${conversationId}`).emit('direct_message_deleted', {
      conversationId,
      messageId,
    })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Message deleted')
})

// ═════════════════════════════════════════════════════════════
// 8. DELETE CONVERSATION (soft delete)
//    Removes conversation from organizer's view
//
//    DELETE /api/organizer/messages/:conversationId
// ═════════════════════════════════════════════════════════════
export const deleteConversation = asyncHandler(async (req, res) => {
  const organizerId    = req.organizer.id
  const conversationId = req.params.conversationId

  // Check if conversation exists and organizer is a participant
  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: organizerId,
    isActive    : true,
  })

  if (!conversation) {
    return errorResponse(res, 404, 'Conversation not found')
  }

  // 🔹 Soft delete (recommended)
  conversation.isActive = false
  await conversation.save()

  // OPTIONAL: also mark all messages as deleted (if needed)
  await DirectMessage.updateMany(
    { conversationId },
    { $set: { isDeleted: true } }
  )

  // 🔹 Emit socket event
  try {
    getIO().to(`user:${organizerId}`).emit('conversation_deleted', {
      conversationId,
    })
  } catch {}

  return successResponse(res, 200, 'Conversation deleted successfully')
})

// ═════════════════════════════════════════════════════════════
// 9. EDIT MESSAGE (only sender can edit)
//    PUT /api/organizer/messages/:conversationId/:messageId
// ═════════════════════════════════════════════════════════════
export const editMessage = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { conversationId, messageId } = req.params
  const { text } = req.body

  // Validate input
  if (!text?.trim()) {
    return errorResponse(res, 400, 'Message text is required')
  }

  if (text.trim().length > 2000) {
    return errorResponse(res, 400, 'Message too long (max 2000 characters)')
  }

  // Find message (only sender can edit)
  const message = await DirectMessage.findOne({
    _id           : messageId,
    conversationId,
    sender        : organizerId,
    isDeleted     : false,
  })

  if (!message) {
    return errorResponse(res, 404, 'Message not found or not editable')
  }

  // Optional: restrict editing time (e.g., 15 mins)
  const EDIT_LIMIT = 15 * 60 * 1000 // 15 minutes
  if (Date.now() - new Date(message.createdAt).getTime() > EDIT_LIMIT) {
    return errorResponse(res, 400, 'Edit time expired')
  }

  // Update message
  message.text = text.trim()
  message.isEdited = true
  message.editedAt = new Date()

  await message.save()

  const payload = {
    id        : message._id,
    text      : message.text,
    isEdited  : message.isEdited,
    editedAt  : message.editedAt,
  }

  // 🔹 Socket update
  try {
    getIO().to(`dm:${conversationId}`).emit('direct_message_edited', {
      conversationId,
      message: payload,
    })
  } catch {}

  return successResponse(res, 200, 'Message updated', { message: payload })
})
