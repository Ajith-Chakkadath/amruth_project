import { DirectConversation, DirectMessage } from '../models/DirectMessage.model.js'
import User             from '../models/User.model.js'
import { getIO }        from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler     from '../../utils/asyncHandler.js'
import { uploadImageToS3 ,uploadAudioToS3} from '../../config/s3.js'
import { createNotification, NotificationTemplates } from '../handlers/notification.handler.js'

// ─────────────────────────────────────────────────────────────
// HELPER: format conversation for Message list screen
// ─────────────────────────────────────────────────────────────
const formatConversation = (conv, userId) => {
  const other = conv.participants.find(
    (p) => p._id?.toString() !== userId.toString()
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
    // unreadCount: conv.unreadCounts?.get?.(userId.toString()) || 0,
    unreadCount: conv.unreadCounts?.[userId.toString()] || 0,
    updatedAt  : conv.updatedAt,
  }
}

// ─────────────────────────────────────────────────────────────
// HELPER: format message for chat screen
// ─────────────────────────────────────────────────────────────
const formatMessage = (msg) => ({
  id         : msg._id,
  messageType: msg.messageType,
  sender     : msg.sender?._id || msg.sender,
  text       : msg.text       || null,
  attachment : msg.attachment?.url ? {
    url     : msg.attachment.url,
    filename: msg.attachment.filename || null,
    mimeType: msg.attachment.mimeType || null,
    size    : msg.attachment.size     || null,
    duration: msg.attachment.duration || null,
  } : null,
  isRead   : msg.isRead,
  isDeleted: msg.isDeleted,

  isEdited  : msg.isEdited || false,
  editedAt  : msg.editedAt || null,

  createdAt: msg.createdAt,
})

// ─────────────────────────────────────────────────────────────
// HELPER: update conversation last message + unread
// ─────────────────────────────────────────────────────────────
// const updateConversationLastMsg = async (conversation, senderId, text, type, createdAt) => {
//   const otherUserId = conversation.participants.find(
//     (p) => p.toString() !== senderId.toString()
//   )?.toString()

//   await DirectConversation.findByIdAndUpdate(conversation._id, {
//     $set: {
//       lastMessage: { text: text.slice(0, 100), sender: senderId, createdAt, type },
//       [`unreadCounts.${otherUserId}`]:
//         (conversation.unreadCounts?.get?.(otherUserId) || 0) + 1,
//     },
//   })

//   return otherUserId
// }

const updateConversationLastMsg = async (conversation, senderId, text, type, createdAt) => {
  const otherUserId = conversation.participants.find(
    (p) => p.toString() !== senderId.toString()
  )?.toString()

  await DirectConversation.findByIdAndUpdate(conversation._id, {
    $set: {
      lastMessage: {
        text: text.slice(0, 100),
        sender: senderId,
        createdAt,
        type,
      },
    },
    $inc: {
      [`unreadCounts.${otherUserId}`]: 1,
    },
  })

  return otherUserId
}

// ═════════════════════════════════════════════════════════════
// 1. GET ALL CONVERSATIONS
//    Screen: Message screen — conversation list with search
//    Also provides totalUnread for message icon badge on home
//
//    GET /api/user/messages?page=1&limit=20&search=keyword
// ═════════════════════════════════════════════════════════════
export const getConversations = asyncHandler(async (req, res) => {
  const userId              = req.user.id
  const { page = 1, limit = 20, search } = req.query
  const skip                = (Number(page) - 1) * Number(limit)

  const [conversations, total] = await Promise.all([
    DirectConversation.find({ participants: userId, isActive: true })
      .populate('participants', 'name profileImage isOnline')
      .sort({ updatedAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    DirectConversation.countDocuments({ participants: userId, isActive: true }),
  ])

  let formatted = conversations.map((c) => formatConversation(c, userId))

  // Apply search filter by participant name
  if (search?.trim()) {
    formatted = formatted.filter((c) =>
      c.participant.name?.toLowerCase().includes(search.trim().toLowerCase())
    )
  }

  // totalUnread drives message icon badge on home screen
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
// 2. GET OR CREATE CONVERSATION
//    Called when tapping "Message" button on user profile / attendees
//    Connected to network section — same userId used
//
//    POST /api/user/messages/conversation/:userId
// ═════════════════════════════════════════════════════════════
export const getOrCreateConversation = asyncHandler(async (req, res) => {
  const currentUserId = req.user.id
  const targetUserId  = req.params.userId

  if (currentUserId === targetUserId) {
    return errorResponse(res, 400, 'Cannot message yourself')
  }

  const targetUser = await User.findById(targetUserId).select('name profileImage isOnline')
  if (!targetUser) return errorResponse(res, 404, 'User not found')

  // Find existing or create new
  let conversation = await DirectConversation.findOne({
    participants: { $all: [currentUserId, targetUserId] },
    isActive    : true,
  }).populate('participants', 'name profileImage isOnline')

  if (!conversation) {
    conversation = await DirectConversation.create({
      participants: [currentUserId, targetUserId],
      isActive    : true,
    })
    conversation = await DirectConversation.findById(conversation._id)
      .populate('participants', 'name profileImage isOnline')
      .lean()
  }

  return successResponse(res, 200, 'Conversation ready', {
    conversation: formatConversation(conversation, currentUserId),
  })
})

// ═════════════════════════════════════════════════════════════
// 3. GET MESSAGES IN CONVERSATION (paginated)
//    Screen: Chat screen — Jenny Wilson, Online, message bubbles
//
//    GET /api/user/messages/:conversationId?page=1&limit=30
// ═════════════════════════════════════════════════════════════
export const getMessages = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const conversationId = req.params.conversationId
  const { page = 1, limit = 30 } = req.query
  const skip           = (Number(page) - 1) * Number(limit)

  const conversation = await DirectConversation.findOne({
    _id         : conversationId,
    participants: userId,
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

  // Mark other user's messages as read
  const otherUser = conversation.participants.find(
    (p) => p._id.toString() !== userId.toString()
  )

  if (otherUser) {
    await Promise.all([
      DirectMessage.updateMany(
        { conversationId, sender: otherUser._id, isRead: false },
        { $set: { isRead: true, readAt: new Date() } }
      ),
      DirectConversation.findByIdAndUpdate(conversationId, {
        $set: { [`unreadCounts.${userId}`]: 0 },
      }),
    ])
  }

  return successResponse(res, 200, 'Messages fetched', {
    // Chat header — "Jenny Wilson" + "Online" status
    participant: {
      id          : otherUser?._id,
      name        : otherUser?.name         || null,
      profileImage: otherUser?.profileImage || null,
      isOnline    : otherUser?.isOnline     || false,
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
// 4. SEND TEXT MESSAGE (REST fallback — real-time via Socket.IO)
//    Screen: Chat — "Type Something..." input + send icon
//
//    POST /api/user/messages/:conversationId
//    Body: { text }
// ═════════════════════════════════════════════════════════════
export const sendMessage = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const conversationId = req.params.conversationId
  const { text }       = req.body

  if (!text?.trim())             return errorResponse(res, 400, 'Message is required')
  if (text.trim().length > 2000) return errorResponse(res, 400, 'Message too long (max 2000 characters)')

  const conversation = await DirectConversation.findOne({
    _id: conversationId, participants: userId, isActive: true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  const message = await DirectMessage.create({
    conversationId,
    sender     : userId,
    messageType: 'text',
    text       : text.trim(),
    isRead     : false,
  })

  const otherUserId = await updateConversationLastMsg(
    conversation, userId, text.trim(), 'text', message.createdAt
  )

  const payload = formatMessage(message)

  // Real-time via Socket.IO
  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherUserId}`).emit('dm_notification', { conversationId, senderId: userId, text: text.trim() })
  } catch { /* Socket not critical */ }

  // In-app notification
  const sender = await User.findById(userId).select('name')
  if (sender) {
    await createNotification({
      userId  : otherUserId,
      ...NotificationTemplates.newMessage(sender.name),
      refId   : conversationId,
      refType : 'Message',
      data    : { conversationId, senderId: userId },
    })
  }

  return successResponse(res, 201, 'Message sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 5. SEND IMAGE MESSAGE
//    Screen: Chat — paperclip/image attachment icon
//
//    POST /api/user/messages/:conversationId/image
//    Form-data: image (file, max 10MB) + caption? (text)
// ═════════════════════════════════════════════════════════════
export const sendImageMessage = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const conversationId = req.params.conversationId

  if (!req.file) return errorResponse(res, 400, 'Image file is required')

  const conversation = await DirectConversation.findOne({
    _id: conversationId, participants: userId, isActive: true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  // Upload using your existing uploadImageToS3 from config/s3.js
  const uploaded = await uploadImageToS3(req.file, { folder: 'messages/images' })

  const message = await DirectMessage.create({
    conversationId,
    sender     : userId,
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

  // const otherUserId = await updateConversationLastMsg(
  //   conversation, userId, '📷 Image', 'image', message.createdAt
  // )

  const previewText = message.text || '📷 Image'

const otherUserId = await updateConversationLastMsg(
  conversation,
  userId,
  previewText,
  'image',
  message.createdAt
)

  const payload = formatMessage(message)

  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherUserId}`).emit('dm_notification', { conversationId, senderId: userId, text: previewText })
  } catch { /* Socket not critical */ }

  return successResponse(res, 201, 'Image sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 6. SEND AUDIO MESSAGE
//    Screen: Chat — audio/mic attachment
//
//    POST /api/user/messages/:conversationId/audio
//    Form-data: audio (file, max 25MB) + duration? (seconds)
// ═════════════════════════════════════════════════════════════
export const sendAudioMessage = asyncHandler(async (req, res) => {
  const userId         = req.user.id
  const conversationId = req.params.conversationId

  if (!req.file) return errorResponse(res, 400, 'Audio file is required')

  const conversation = await DirectConversation.findOne({
    _id: conversationId, participants: userId, isActive: true,
  })
  if (!conversation) return errorResponse(res, 404, 'Conversation not found')

  // Upload using your existing uploadAudioToS3 from config/s3.js
  const uploaded = await uploadAudioToS3(req.file, { folder: 'messages/audio' })

  const message = await DirectMessage.create({
    conversationId,
    sender     : userId,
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

  const otherUserId = await updateConversationLastMsg(
    conversation, userId, '🎵 Audio', 'audio', message.createdAt
  )

  const payload = formatMessage(message)

  try {
    const io = getIO()
    io.to(`dm:${conversationId}`).emit('new_direct_message', { conversationId, message: payload })
    io.to(`user:${otherUserId}`).emit('dm_notification', { conversationId, senderId: userId, text: '🎵 Audio' })
  } catch { /* Socket not critical */ }

  return successResponse(res, 201, 'Audio sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 7. DELETE MESSAGE
//    DELETE /api/user/messages/:conversationId/:messageId
// ═════════════════════════════════════════════════════════════
export const deleteMessage = asyncHandler(async (req, res) => {
  const userId                        = req.user.id
  const { conversationId, messageId } = req.params

  const message = await DirectMessage.findOne({
    _id: messageId, conversationId, sender: userId,
  })
  if (!message) return errorResponse(res, 404, 'Message not found')

  message.isDeleted = true
  await message.save()

  try {
    getIO().to(`dm:${conversationId}`).emit('direct_message_deleted', { conversationId, messageId })
  } catch { /* Socket not critical */ }

  return successResponse(res, 200, 'Message deleted')
})

// ═════════════════════════════════════════════════════════════
// 8. EDIT MESSAGE
//    PATCH /api/user/messages/:conversationId/:messageId
//    Body: { text }
// ═════════════════════════════════════════════════════════════
export const editMessage = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { conversationId, messageId } = req.params
  const { text } = req.body

  if (!text?.trim()) {
    return errorResponse(res, 400, 'Message is required')
  }

  if (text.trim().length > 2000) {
    return errorResponse(res, 400, 'Message too long (max 2000 characters)')
  }

  // Only sender can edit
  const message = await DirectMessage.findOne({
    _id: messageId,
    conversationId,
    sender: userId,
    isDeleted: false,
  })

  if (!message) {
    return errorResponse(res, 404, 'Message not found')
  }

  // Optional: only allow editing text messages
  if (message.messageType !== 'text') {
    return errorResponse(res, 400, 'Only text messages can be edited')
  }

  message.text = text.trim()
  message.isEdited = true
  message.editedAt = new Date()

  await message.save()

  // Update last message if this is latest message
  const conversation = await DirectConversation.findById(conversationId)

  if (
    conversation?.lastMessage &&
    conversation.lastMessage.sender?.toString() === userId.toString() &&
    conversation.lastMessage.createdAt?.toString() === message.createdAt?.toString()
  ) {
    await DirectConversation.findByIdAndUpdate(conversationId, {
      $set: {
        'lastMessage.text': text.trim().slice(0, 100),
      },
    })
  }

  const payload = formatMessage(message)

  // Realtime update
  try {
    getIO().to(`dm:${conversationId}`).emit('direct_message_edited', {
      conversationId,
      message: payload,
    })
  } catch {
    /* Socket not critical */
  }

  return successResponse(res, 200, 'Message edited', {
    message: payload,
  })
})