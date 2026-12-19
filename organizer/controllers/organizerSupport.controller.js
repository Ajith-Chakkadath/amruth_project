import  SupportTicket from '../../user/models/SupportTicket.model.js'
import SupportMessage from '../../user/models/SupportMessage.model.js'
import { getIO } from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

/* ─────────────────────────────────────────────
1. GET SUPPORT OPTIONS
──────────────────────────────────────────── */
export const getSupportOptions = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'Support options fetched', {
    options: [
      {
        id: 'email',
        label: 'Email support',
        description: 'Send us an email and we will respond within 24 hours',
        icon: 'email',
      },
      {
        id: 'live_chat',
        label: 'Live Chat',
        description: 'Chat with our support team in real-time',
        icon: 'chat',
      },
    ],
  })
})

/* ─────────────────────────────────────────────
2. EMAIL SUPPORT
──────────────────────────────────────────── */
export const sendEmailSupport = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { subject, message } = req.body

  if (!subject?.trim()) return errorResponse(res, 400, 'Subject is required')
  if (!message?.trim()) return errorResponse(res, 400, 'Message is required')

  await SupportTicket.create({
    userId: organizerId,
    userRole: 'organizer',
    type: 'email',
    subject: subject.trim(),
    status: 'pending',
  })

  return successResponse(res, 200, 'Support email sent')
})

/* ─────────────────────────────────────────────
3. START LIVE CHAT
──────────────────────────────────────────── */
export const startLiveChat = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id

  // check existing chat
  let ticket = await SupportTicket.findOne({
    userId: organizerId,
    userRole: 'organizer',
    type: 'live_chat',
    status: { $in: ['open', 'pending'] },
  })

  // create if not exists
  if (!ticket) {
    ticket = await SupportTicket.create({
      userId: organizerId,
      userRole: 'organizer',
      type: 'live_chat',
      subject: 'Support Chat',
      status: 'open',
      isAgentOnline: true,
    })
  }

  const messages = await SupportMessage.find({ ticketId: ticket._id })
    .sort({ createdAt: 1 })
    .lean()

  return successResponse(res, 200, 'Live chat started', {
    chatId: ticket._id,
    status: ticket.status,
    isAgentOnline: ticket.isAgentOnline,
    supportTeam: {
      name: 'Support team',
      status: 'Online',
    },
    messages: messages.map((m) => ({
      id: m._id,
      senderType: m.senderType,
      text: m.text,
      isRead: m.isRead,
      createdAt: m.createdAt,
    })),
  })
})

/* ─────────────────────────────────────────────
4. GET CHAT MESSAGES
──────────────────────────────────────────── */
export const getChatMessages = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { chatId } = req.params
  const { page = 1, limit = 30 } = req.query

  const skip = (page - 1) * limit

  const ticket = await SupportTicket.findOne({
    _id: chatId,
    userId: organizerId,
    userRole: 'organizer',
  })

  if (!ticket) return errorResponse(res, 404, 'Chat not found')

  const [messages, total] = await Promise.all([
    SupportMessage.find({ ticketId: chatId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    SupportMessage.countDocuments({ ticketId: chatId }),
  ])

  // mark support messages as read
  await SupportMessage.updateMany(
    { ticketId: chatId, senderType: 'support', isRead: false },
    { $set: { isRead: true, readAt: new Date() } }
  )

  return successResponse(res, 200, 'Chat messages fetched', {
    chatId,
    status: ticket.status,
    isAgentOnline: ticket.isAgentOnline,
    messages: messages.reverse().map((m) => ({
      id: m._id,
      senderType: m.senderType,
      text: m.text,
      isRead: m.isRead,
      createdAt: m.createdAt,
    })),
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      hasMore: page * limit < total,
    },
  })
})

/* ─────────────────────────────────────────────
5. SEND MESSAGE
──────────────────────────────────────────── */
export const sendChatMessage = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { chatId } = req.params
  const { message } = req.body

  if (!message?.trim())
    return errorResponse(res, 400, 'Message is required')

  const ticket = await SupportTicket.findOne({
    _id: chatId,
    userId: organizerId,
    userRole: 'organizer',
  })

  if (!ticket) return errorResponse(res, 404, 'Chat not found')
  if (ticket.status === 'closed')
    return errorResponse(res, 400, 'Chat is closed')

  const msg = await SupportMessage.create({
    ticketId: chatId,
    senderType: 'user',
    senderId: organizerId,
    text: message.trim(),
    isRead: false,
  })

  await SupportTicket.findByIdAndUpdate(chatId, {
    $inc: { totalMessages: 1, unreadByAdmin: 1 },
    $set: {
      lastMessage: {
        text: message.trim().slice(0, 100),
        sender: 'user',
        createdAt: msg.createdAt,
      },
    },
  })

  const payload = {
    id: msg._id,
    ticketId: chatId,
    senderType: 'user',
    text: msg.text,
    isRead: false,
    createdAt: msg.createdAt,
  }

  try {
    const io = getIO()
    io.to(`chat:${chatId}`).emit('new_message', payload)
    io.to('admin').emit('new_ticket_message', { chatId, message: payload })
  } catch (err) {}

  return successResponse(res, 201, 'Message sent', {
    message: payload,
  })
})