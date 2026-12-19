import SupportTicket from '../models/SupportTicket.model.js'
import SupportMessage from '../models/SupportMessage.model.js'
import { getIO } from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

/* ─────────────────────────────────────────────
1. GET SUPPORT OPTIONS
──────────────────────────────────────────── */
export const getSupportOptions = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'Support options fetched', {
    options: [
      { id: 'email', label: 'Email support', description: 'Send us an email', icon: 'email' },
      { id: 'live_chat', label: 'Live Chat', description: 'Chat with our support team', icon: 'chat' },
    ],
  })
})

/* ─────────────────────────────────────────────
2. EMAIL SUPPORT
──────────────────────────────────────────── */
export const sendEmailSupport = asyncHandler(async (req, res) => {
  if (!req.user?.id) {
    return errorResponse(res, 401, 'Unauthorized')
  }

  const userId = req.user.id
  const userRole = req.user.role || 'user' // ✅ FIX (safe fallback)

  const { subject, message } = req.body

  if (!subject?.trim()) return errorResponse(res, 400, 'Subject is required')
  if (!message?.trim()) return errorResponse(res, 400, 'Message is required')

  const ticket = await SupportTicket.create({
    userId,
    userRole, // ✅ REQUIRED FIX
    type: 'email',
    subject: subject.trim(),
    status: 'open',
    lastMessage: {
      text: message.trim().slice(0, 100),
      sender: 'user',
      createdAt: new Date(),
    },
    totalMessages: 1,
    unreadByAdmin: 1,
  })

  await SupportMessage.create({
    ticketId: ticket._id,
    senderType: 'user',
    senderId: userId,
    text: message.trim(),
  })

  try {
    getIO().to('admin').emit('new_ticket', {
      ticketId: ticket._id,
      type: 'email',
      subject: ticket.subject,
      userId,
    })
  } catch {}

  return successResponse(res, 201, 'Support email sent', {
    ticketId: ticket._id,
    status: ticket.status,
  })
})

/* ─────────────────────────────────────────────
3. START OR GET LIVE CHAT
──────────────────────────────────────────── */
export const startOrGetChat = asyncHandler(async (req, res) => {
  if (!req.user?.id) {
    return errorResponse(res, 401, 'Unauthorized')
  }

  const userId = req.user.id
  const userRole = req.user.role || 'user' // ✅ FIX

  let ticket = await SupportTicket.findOne({
    userId,
    userRole,
    type: 'live_chat',
    status: { $in: ['open', 'pending'] },
  })

  if (!ticket) {
    ticket = await SupportTicket.create({
      userId,
      userRole, // ✅ REQUIRED FIX
      type: 'live_chat',
      status: 'open',
      isAgentOnline: true,
      totalMessages: 1,
      unreadByUser: 0,
      unreadByAdmin: 1,
      lastMessage: {
        text: 'Hi there! 👋 Welcome to support. How can we help you?',
        sender: 'support',
        createdAt: new Date(),
      },
    })

    await SupportMessage.create({
      ticketId: ticket._id,
      senderType: 'support',
      senderId: null,
      text: 'Hi there! 👋 Welcome to support. How can we help you?',
      isRead: false,
    })

    try {
      getIO().to('admin').emit('new_ticket', {
        ticketId: ticket._id,
        type: 'live_chat',
        userId,
      })
    } catch {}
  }

  const messages = await SupportMessage.find({ ticketId: ticket._id })
    .sort({ createdAt: -1 })
    .limit(30)
    .lean()

  await Promise.all([
    SupportMessage.updateMany(
      { ticketId: ticket._id, senderType: 'support', isRead: false },
      { $set: { isRead: true, readAt: new Date() } }
    ),
    SupportTicket.findByIdAndUpdate(ticket._id, { $set: { unreadByUser: 0 } }),
  ])

  return successResponse(res, 200, 'Chat ready', {
    chatId: ticket._id,
    status: ticket.status,
    isAgentOnline: ticket.isAgentOnline,
    supportTeam: {
      name: 'Support team',
      status: ticket.isAgentOnline ? 'Online' : 'Offline',
    },
    messages: messages.reverse(),
  })
})

/* ─────────────────────────────────────────────
4. SEND MESSAGE
──────────────────────────────────────────── */
export const sendMessage = asyncHandler(async (req, res) => {
  if (!req.user?.id) {
    return errorResponse(res, 401, 'Unauthorized')
  }

  const userId = req.user.id
  const userRole = req.user.role || 'user'

  const { chatId } = req.params
  const { message } = req.body

  if (!message?.trim()) return errorResponse(res, 400, 'Message is required')

  const ticket = await SupportTicket.findOne({
    _id: chatId,
    userId,
    userRole,
  })

  if (!ticket) return errorResponse(res, 404, 'Chat not found')
  if (ticket.status === 'closed') return errorResponse(res, 400, 'Chat is closed')

  const msg = await SupportMessage.create({
    ticketId: chatId,
    senderType: 'user',
    senderId: userId,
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

  try {
    const io = getIO()
    const payload = {
      id: msg._id,
      ticketId: chatId,
      senderType: 'user',
      text: msg.text,
      createdAt: msg.createdAt,
    }

    io.to(`chat:${chatId}`).emit('new_message', payload)
    io.to('admin').emit('new_ticket_message', { ticketId: chatId, message: payload })
  } catch {}

  return successResponse(res, 201, 'Message sent', {
    message: msg,
  })
})

export const getChatMessages = asyncHandler(async (req, res) => {
  if (!req.user?.id) {
    return errorResponse(res, 401, 'Unauthorized')
  }

  const userId = req.user.id
  const userRole = req.user.role || 'user'

  const { chatId } = req.params
  const { page = 1, limit = 30 } = req.query

  const skip = (Number(page) - 1) * Number(limit)

  const ticket = await SupportTicket.findOne({
    _id: chatId,
    userId,
    userRole,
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

  return successResponse(res, 200, 'Messages fetched', {
    messages: messages.reverse().map((m) => ({
      id: m._id,
      senderType: m.senderType,
      text: m.text,
      createdAt: m.createdAt,
      isRead: m.isRead,
    })),
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: Number(page) * Number(limit) < total,
    },
  })
})

export const getPrivacyPolicy = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'Privacy policy fetched', {
    privacyPolicy: {
      title      : 'Privacy Policy',
      lastUpdated: '2026-01-01',
      sections: [
        {
          heading: '1. Information We Collect',
          content: 'MeetNex are a premium event and professional networking platform designed to connect ambitious professionals through curated experiences. We value your trust and are committed to protecting your privacy and personal information.\n\nThis Privacy Policy explains how we collect, use, store, and protect your information when you use the MeetNex application, website, and related services.',
          subSections: [
            { heading: '1.1 Personal Information', points: ['Full name', 'Email address', 'Phone number', 'Profile photo', 'Professional details (role, company, interests)'] },
            { heading: '1.2 Event & Usage Information', points: ['Events you view, RSVP to, or attend', 'Connections and interactions within the platform', 'Messages sent through MeetNex', 'Feedback and reviews'] },
            { heading: '1.3 Payment Information', points: ['Payment method details (processed securely by third-party payment providers)', 'Transaction history', 'MeetNex does not store sensitive payment data such as full card numbers or CVV codes.'] },
            { heading: '1.4 Technical Information', points: ['Device information', 'IP address', 'Browser type', 'App usage data and analytics'] },
          ],
        },
        {
          heading: '2. How We Use Your Information',
          content: 'We use your information to:',
          points: ['Create and manage your account', 'Recommend relevant events and connections', 'Enable event participation and networking', 'Process payments and transactions', 'Communicate updates, reminders, and notifications', 'Improve our platform and user experience'],
        },
        {
          heading: '3. Sharing Your Information',
          content: 'We do not sell your personal information. We may share it with trusted service providers to operate our platform, comply with legal obligations, or protect rights and safety.',
        },
        {
          heading: '4. Data Security',
          content: 'We use industry-standard encryption and security practices to protect your data. However, no method of transmission over the Internet is 100% secure.',
        },
        {
          heading: '5. Your Rights',
          content: 'You have the right to access, update, or delete your personal information. Contact us at privacy@meetnex.com for any requests.',
        },
        {
          heading: '6. Contact Us',
          content: 'For questions about this Privacy Policy, contact us at: privacy@meetnex.com',
        },
      ],
    },
  })
})