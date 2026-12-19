import  SupportMessage from '../../user/models/SupportMessage.model.js'
import  SupportTicket  from '../../user/models/SupportTicket.model.js'
import { getIO }      from '../../config/socket.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler   from '../../utils/asyncHandler.js'
import { escapeRegex } from '../../utils/regex.js'

// ═════════════════════════════════════════════════════════════
// 1. GET SUPPORT OVERVIEW
//    Screen: Support — Total Support, In Progress, Live Chat counts
//            Support Tickets table: ID | User | Subject | Type
//
//    GET /api/admin/support?page=1&limit=20&type=&status=
// ═════════════════════════════════════════════════════════════
export const getSupportOverview = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, type, status, search } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  // ── Summary counts ────────────────────────────────────────
  const [totalSupport, inProgress, liveChat] = await Promise.all([
    SupportTicket.countDocuments({}),
    SupportTicket.countDocuments({ status: 'open' }),
    SupportTicket.countDocuments({ channel: 'live_chat', status: { $in: ['open', 'pending'] } }),
  ])

  // ── Tickets list ──────────────────────────────────────────
  const ticketQuery = {}
  if (type)   ticketQuery.channel = type    // 'email' | 'live_chat'
  if (status) ticketQuery.status  = status  // 'open' | 'pending' | 'resolved' | 'closed'

  if (search?.trim()) {
    ticketQuery.$or = [
      { subject  : { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }

  const [tickets, total] = await Promise.all([
    SupportTicket.find(ticketQuery)
      .populate('userId', 'name email profileImage')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    SupportTicket.countDocuments(ticketQuery),
  ])

  return successResponse(res, 200, 'Support overview fetched', {
    // Stat cards
    summary: {
      totalSupport,
      inProgress,
      liveChat,
    },
    // Tickets table
    tickets: tickets.map((t) => ({
      id       : t._id,
      supportId: `Meet02-WF${String(t._id).slice(-2).toUpperCase()}`,
      user     : {
        id          : t.userId?._id,
        name        : t.userId?.name  || 'Unknown',
        email       : t.userId?.email || '',
        profileImage: t.userId?.profileImage || null,
      },
      subject       : t.subject,
      channel       : t.channel,     // 'email' | 'live_chat'
      type          : t.channel === 'live_chat' ? 'Chat' : 'Email',
      status        : t.status,
      isAgentOnline : t.isAgentOnline || false,
      unreadByAdmin : t.unreadByAdmin || 0,
      lastMessage   : t.lastMessage?.text || null,
      createdAt     : t.createdAt,
      updatedAt     : t.updatedAt,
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
// 2. GET TICKET DETAIL + MESSAGES
//    Screen: Live Chat — admin views full conversation
//
//    GET /api/admin/support/:ticketId
// ═════════════════════════════════════════════════════════════
export const getTicketDetail = asyncHandler(async (req, res) => {
  const ticket = await SupportTicket.findById(req.params.ticketId)
    .populate('userId', 'name email profileImage')
    .lean()

  if (!ticket) return errorResponse(res, 404, 'Ticket not found')

  const messages = await SupportMessage.find({ ticketId: ticket._id })
    .sort({ createdAt: 1 })
    .lean()

  // Mark unread as read by admin
  await Promise.all([
    SupportMessage.updateMany(
      { ticketId: ticket._id, senderType: 'user', isRead: false },
      { $set: { isRead: true } }
    ),
    SupportTicket.findByIdAndUpdate(ticket._id, { $set: { unreadByAdmin: 0 } }),
  ])

  return successResponse(res, 200, 'Ticket detail fetched', {
    ticket: {
      id           : ticket._id,
      user         : ticket.userId,
      subject      : ticket.subject,
      channel      : ticket.channel,
      status       : ticket.status,
      isAgentOnline: ticket.isAgentOnline || false,
    },
    messages: messages.map((m) => ({
      id        : m._id,
      senderType: m.senderType, // 'user' | 'support'
      text      : m.text,
      isRead    : m.isRead,
      createdAt : m.createdAt,
    })),
  })
})

// ═════════════════════════════════════════════════════════════
// 3. ADMIN REPLY TO SUPPORT TICKET (Live Chat)
//    Screen: Live Chat — admin sends message
//
//    POST /api/admin/support/:ticketId/reply
//    Body: { message }
// ═════════════════════════════════════════════════════════════
export const replyToTicket = asyncHandler(async (req, res) => {
  const { message } = req.body
  if (!message?.trim()) return errorResponse(res, 400, 'Message is required')

  const ticket = await SupportTicket.findById(req.params.ticketId)
  if (!ticket)                  return errorResponse(res, 404, 'Ticket not found')
  if (ticket.status === 'closed') return errorResponse(res, 400, 'Ticket is closed')

  const msg = await SupportMessage.create({
    ticketId  : ticket._id,
    senderType: 'support',
    senderId  : req.admin.id,
    text      : message.trim(),
    isRead    : false,
  })

  await SupportTicket.findByIdAndUpdate(ticket._id, {
    $set: {
      status      : 'open',
      lastMessage : { text: message.trim().slice(0, 100), sender: 'support', createdAt: msg.createdAt },
      isAgentOnline: true,
    },
    $inc: { totalMessages: 1 },
  })

  const payload = {
    id        : msg._id,
    ticketId  : ticket._id,
    senderType: 'support',
    text      : msg.text,
    isRead    : false,
    createdAt : msg.createdAt,
  }

  // Real-time: notify user via Socket.IO
  try {
    const io = getIO()
    io.to(`chat:${ticket._id}`).emit('new_message', payload)
    io.to(`user:${ticket.userId}`).emit('support_reply', { ticketId: ticket._id, message: payload })
  } catch { /* Socket not critical */ }

  return successResponse(res, 201, 'Reply sent', { message: payload })
})

// ═════════════════════════════════════════════════════════════
// 4. UPDATE TICKET STATUS
//    PATCH /api/admin/support/:ticketId/status
//    Body: { status: 'open' | 'resolved' | 'closed' | 'pending' }
// ═════════════════════════════════════════════════════════════
export const updateTicketStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const allowed = ['open', 'pending', 'resolved', 'closed']
  if (!allowed.includes(status))
    return errorResponse(res, 400, `status must be one of: ${allowed.join(', ')}`)

  const ticket = await SupportTicket.findByIdAndUpdate(
    req.params.ticketId,
    { $set: { status } },
    { new: true }
  ).select('_id status subject')

  if (!ticket) return errorResponse(res, 404, 'Ticket not found')

  return successResponse(res, 200, 'Ticket status updated', {
    id: ticket._id, status: ticket.status,
  })
})
