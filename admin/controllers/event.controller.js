import Event        from '../../organizer/models/Event.model.js'
import Registration from '../../user/models/Registration.model.js'
import Payment      from '../../user/models/Payment.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import { escapeRegex } from '../../utils/regex.js'

// ═════════════════════════════════════════════════════════════
// EVENTS
// ═════════════════════════════════════════════════════════════

// 1. GET ALL EVENTS
//    Screen: Events — table: Events | Organiser | Category | Price
//
//    GET /api/admin/events?search=&status=&category=&page=1&limit=20
// ═════════════════════════════════════════════════════════════
export const getEvents = asyncHandler(async (req, res) => {
  const { search, status, category, page = 1, limit = 20 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const query = {}

  if (search?.trim()) {
    query.$or = [
      { title   : { $regex: escapeRegex(search.trim()), $options: 'i' } },
      { category: { $regex: escapeRegex(search.trim()), $options: 'i' } },
    ]
  }
  if (status)   query.status   = status
  if (category) query.category = { $regex: escapeRegex(category.trim()), $options: 'i' }

  const [events, total] = await Promise.all([
    Event.find(query)
      .populate('organizer', 'name email organizationName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Event.countDocuments(query),
  ])

  const formatPrice = (e) => {
    if (e.ticketType === 'free') return 'Free'
    if (!e.ticketTiers?.length)  return 'Free'
    return `$${Math.min(...e.ticketTiers.map((t) => t.price))}`
  }

  return successResponse(res, 200, 'Events fetched', {
    events: events.map((e) => ({
      id             : e._id,
      title          : e.title,
      category       : e.category   || 'General',
      eventType      : e.eventType,
      status         : e.status,
      startDate      : e.startDate,
      startTime      : e.startTime  || null,
      price          : formatPrice(e),
      ticketType     : e.ticketType,
      organizer      : {
        id  : e.organizer?._id,
        name: e.organizer?.name || e.organizer?.organizationName || 'Unknown',
      },
      attendeeCount  : e.attendees?.length || 0,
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
// 2. GET EVENT DETAIL
//    GET /api/admin/events/:eventId
// ═════════════════════════════════════════════════════════════
export const getEventDetail = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.eventId)
    .populate('organizer', 'name email organizationName profileImage')
    .lean()
  if (!event) return errorResponse(res, 404, 'Event not found')

  const [registrationCount, revenue] = await Promise.all([
    Registration.countDocuments({ event: event._id, status: 'confirmed' }),
    Payment.aggregate([
      { $match: { event: event._id, status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),
  ])

  return successResponse(res, 200, 'Event detail fetched', {
    event: {
      ...event,
      registrationCount,
      revenue: revenue[0]?.total || 0,
    },
  })
})

// ═════════════════════════════════════════════════════════════
// 3. UPDATE EVENT STATUS (publish / cancel / feature)
//    PATCH /api/admin/events/:eventId/status
//    Body: { status: 'published' | 'cancelled' | 'draft' }
// ═════════════════════════════════════════════════════════════
export const updateEventStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const allowed = ['published', 'cancelled', 'draft', 'completed']
  if (!allowed.includes(status))
    return errorResponse(res, 400, `status must be one of: ${allowed.join(', ')}`)

  const event = await Event.findByIdAndUpdate(
    req.params.eventId,
    { $set: { status } },
    { new: true }
  ).select('title status')

  if (!event) return errorResponse(res, 404, 'Event not found')

  return successResponse(res, 200, 'Event status updated', {
    id: event._id, title: event.title, status: event.status,
  })
})

// ═════════════════════════════════════════════════════════════
// 4. DELETE EVENT
//    DELETE /api/admin/events/:eventId
// ═════════════════════════════════════════════════════════════
export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.eventId, {
    $set: { status: 'cancelled' },
  })
  if (!event) return errorResponse(res, 404, 'Event not found')
  return successResponse(res, 200, 'Event cancelled/deleted')
})


