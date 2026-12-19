import Event from '../../organizer/models/Event.model.js'
import Registration from '../models/Registration.model.js'
import User from '../models/User.model.js'
import mongoose from 'mongoose'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const formatPrice = (event) => {
  if (event.ticketType === 'free') return 'Free'
  if (!event.ticketTiers?.length) return 'Free'
  return `$${Math.min(...event.ticketTiers.map((t) => t.price))}`
}

const formatEventCard = (event, registration, isSaved = false) => ({
  id: event._id,
  title: event.title,
  category: event.category || null,
  eventType: event.eventType,
  startDate: event.startDate,
  startTime: event.startTime || null,
  venueAddress: event.venueAddress || null,
  meetingLink: event.meetingLink || null,
  coverImage: event.coverImage || null,
  price: formatPrice(event),
  ticketType: event.ticketType,
  organizer: event.organizer || null,

  attendeeAvatars: (event.attendees || []).slice(0, 3).map((a) => ({
    id: a.user?._id || a.user,
    profileImage: a.user?.profileImage || null,
  })),

  attendeeCount: event.attendees?.length || 0,
  isSaved,

  registration: registration
    ? {
        id: registration._id,
        status: registration.status,
        paymentStatus: registration.paymentStatus,
        ticketTier: registration.ticketTier,
        ticketCode: registration.ticketCode || null,
      }
    : null,
})

// ─────────────────────────────────────────────
// DATE FILTER
// ─────────────────────────────────────────────
const filterByTab = (events, tab) => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  if (tab === 'upcoming') {
    return events.filter(e => new Date(e.eventId.startDate) >= now)
  }

  if (tab === 'complete') {
    return events.filter(e => new Date(e.eventId.startDate) < now)
  }

  return events
}

// ─────────────────────────────────────────────
// PAGINATION
// ─────────────────────────────────────────────
const buildPagination = (total, page, limit) => ({
  total,
  page: Number(page),
  limit: Number(limit),
  totalPages: Math.ceil(total / Number(limit)),
  hasMore: (Number(page) - 1) * Number(limit) + Number(limit) < total,
})


// ════════════════════════════════════════════
// GET ALL REGISTERED EVENTS (PAYMENT COMPLETED ONLY)
// ════════════════════════════════════════════
// export const getMyRegisteredEvents = asyncHandler(async (req, res) => {
//   const userId = req.user.id
//   const { tab = 'all', page = 1, limit = 10 } = req.query
//   const skip = (Number(page) - 1) * Number(limit)

//   // ─────────────────────────────────────────────
//   // 1. Get saved events
//   // ─────────────────────────────────────────────
//   const user = await User.findById(userId).select('savedEvents').lean()
//   const savedIds = user?.savedEvents || []

//   // ─────────────────────────────────────────────
//   // 2. Get all registrations
//   // ─────────────────────────────────────────────
//   const registrations = await Registration.find({ userId })
//     .populate({
//       path: 'eventId',
//       populate: [
//         { path: 'organizer', select: 'organizationName organizationLogo' },
//         { path: 'attendees.user', select: 'profileImage' },
//       ],
//     })
//     .sort({ createdAt: -1 })
//     .lean()

//   // ─────────────────────────────────────────────
//   // 3. FILTER → ONLY COMPLETED PAYMENTS
//   // ─────────────────────────────────────────────
//   let filtered = registrations.filter(r =>
//     r.eventId &&
//     ['published', 'completed'].includes(r.eventId.status) &&
//     r.status !== 'cancelled' &&
//     r.paymentStatus === 'completed' // ✅ MAIN CONDITION
//   )

//   // ─────────────────────────────────────────────
//   // 4. TAB FILTER (date based)
//   // ─────────────────────────────────────────────
//   const now = new Date()
//   now.setHours(0, 0, 0, 0)

//   if (tab === 'upcoming') {
//     filtered = filtered.filter(r =>
//       new Date(r.eventId.startDate) >= now
//     )
//   }

//   if (tab === 'complete') {
//     filtered = filtered.filter(r =>
//       new Date(r.eventId.startDate) < now
//     )
//   }

//   // ─────────────────────────────────────────────
//   // 5. SORTING
//   // ─────────────────────────────────────────────
//   filtered.sort((a, b) =>
//     tab === 'complete'
//       ? new Date(b.eventId.startDate) - new Date(a.eventId.startDate)
//       : new Date(a.eventId.startDate) - new Date(b.eventId.startDate)
//   )

//   // ─────────────────────────────────────────────
//   // 6. PAGINATION
//   // ─────────────────────────────────────────────
//   const paginated = filtered.slice(skip, skip + Number(limit))

//   // ─────────────────────────────────────────────
//   // 7. FORMAT RESPONSE
//   // ─────────────────────────────────────────────
//   const events = paginated.map(r =>
//     formatEventCard(
//       r.eventId,
//       r,
//       savedIds.some(id => id.toString() === r.eventId._id.toString())
//     )
//   )

//   return successResponse(res, 200, `Registered events (${tab}) fetched`, {
//     tab,
//     events,
//     pagination: buildPagination(filtered.length, page, limit),
//   })
// })

export const getMyRegisteredEvents = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { tab = 'all', page = 1, limit = 10, type } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  // ─────────────────────────────────────────────
  // ✅ Validate type (optional but recommended)
  // ─────────────────────────────────────────────
  const allowedTypes = ['online', 'physical']
  if (type && !allowedTypes.includes(type)) {
    return errorResponse(res, 400, 'Invalid event type')
  }

  // ─────────────────────────────────────────────
  // 1. Get saved events
  // ─────────────────────────────────────────────
  const user = await User.findById(userId).select('savedEvents').lean()
  const savedIds = user?.savedEvents || []

  const eventFilter = {
    status: { $in: ['published', 'completed'] },
  }
  if (type) eventFilter.eventType = type

  const now = new Date()
  now.setHours(0, 0, 0, 0)
  if (tab === 'upcoming') eventFilter.startDate = { $gte: now }
  if (tab === 'complete') eventFilter.startDate = { $lt: now }

  const pipeline = [
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        status: { $ne: 'cancelled' },
        paymentStatus: 'completed',
      },
    },
    {
      $lookup: {
        from: 'events',
        localField: 'eventId',
        foreignField: '_id',
        as: 'event',
      },
    },
    { $unwind: '$event' },
    { $match: Object.fromEntries(Object.entries(eventFilter).map(([key, value]) => [`event.${key}`, value])) },
    { $sort: tab === 'complete' ? { 'event.startDate': -1 } : { 'event.startDate': 1 } },
    {
      $facet: {
        data: [
          { $skip: skip },
          { $limit: Number(limit) },
          { $set: { eventId: '$event' } },
          { $unset: 'event' },
        ],
        metadata: [{ $count: 'total' }],
      },
    },
  ]
  const [result] = await Registration.aggregate(pipeline)
  const registrations = await Event.populate(result?.data || [], [
    { path: 'eventId.organizer', select: 'organizationName organizationLogo' },
    { path: 'eventId.attendees.user', select: 'profileImage' },
  ])
  const total = result?.metadata?.[0]?.total || 0

  const events = registrations.map(r =>
    formatEventCard(
      r.eventId,
      r,
      savedIds.some(id => id.toString() === r.eventId._id.toString())
    )
  )

  // ─────────────────────────────────────────────
  // 8. RESPONSE
  // ─────────────────────────────────────────────
  return successResponse(res, 200, `Registered events (${tab}) fetched`, {
    tab,
    type: type || 'all',
    events,
    pagination: buildPagination(total, page, limit),
  })
})

// ════════════════════════════════════════════
// 1. ONLINE EVENTS
// ════════════════════════════════════════════
export const getMyOnlineEvents = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { tab = 'all', page = 1, limit = 10 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  // ─────────────────────────────────────────────
  // 1. Get user saved events
  // ─────────────────────────────────────────────
  const user = await User.findById(userId).select('savedEvents').lean()
  const savedIds = user?.savedEvents || []
  const savedSet = new Set(savedIds.map(id => id.toString()))

  // ─────────────────────────────────────────────
  // 🚨 2. SAVE TAB (ONLY SAVED EVENTS)
  // ─────────────────────────────────────────────
  if (tab === 'save') {
    const savedFilter = {
      _id: { $in: savedIds }, // already ObjectIds
      eventType: 'online',
      status: { $in: ['published', 'completed'] },
    }
    const [events, total] = await Promise.all([
      Event.find(savedFilter)
        .populate('organizer', 'organizationName organizationLogo')
        .populate('attendees.user', 'profileImage')
        .sort({ startDate: 1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Event.countDocuments(savedFilter),
    ])

    return successResponse(res, 200, 'Saved events fetched', {
      tab,
      events: events.map(e =>
        formatEventCard(e, null, true) // ✅ always true
      ),
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
        hasMore: skip + Number(limit) < total,
      },
    })
  }

  // ─────────────────────────────────────────────
  // 3. Get ALL online events
  // ─────────────────────────────────────────────
  const eventFilter = {
    eventType: 'online',
    status: { $in: ['published', 'completed'] },
  }
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  if (tab === 'upcoming') eventFilter.startDate = { $gte: now }
  if (tab === 'complete') eventFilter.startDate = { $lt: now }

  const [events, total] = await Promise.all([
    Event.find(eventFilter)
      .populate('organizer', 'organizationName organizationLogo')
      .populate('attendees.user', 'profileImage')
      .sort({ startDate: tab === 'complete' ? -1 : 1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    Event.countDocuments(eventFilter),
  ])

  // ─────────────────────────────────────────────
  // 4. Get user registrations
  // ─────────────────────────────────────────────
  const registrations = await Registration.find({ userId }).lean()

  const regMap = new Map(
    registrations.map(r => [r.eventId.toString(), r])
  )

  const mapped = events.map(event => {
    const registration = regMap.get(event._id.toString())

    return formatEventCard(
      event,
      registration || null,
      savedSet.has(event._id.toString())
    )
  })

  return successResponse(res, 200, 'Online events fetched', {
    tab,
    events: mapped,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)),
      hasMore: skip + Number(limit) < total,
    },
  })
})

// ════════════════════════════════════════════
// 2. PHYSICAL EVENTS
// ════════════════════════════════════════════
export const getMyTickets = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { tab = 'all', page = 1, limit = 10 } = req.query
  const skip = (Number(page) - 1) * Number(limit)

  const user = await User.findById(userId).select('savedEvents').lean()
  const savedIds = user?.savedEvents || []

  if (tab === 'save') {
    const [events, total] = await Promise.all([
      Event.find({
        _id: { $in: savedIds },
        eventType: 'physical',
        status: { $in: ['published', 'completed'] },
      })
        .populate('organizer', 'organizationName organizationLogo')
        .populate('attendees.user', 'profileImage')
        .sort({ startDate: 1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),

      Event.countDocuments({
        _id: { $in: savedIds },
        eventType: 'physical',
        status: { $in: ['published', 'completed'] },
      }),
    ])

    return successResponse(res, 200, 'Saved ticket events fetched', {
      tab,
      events: events.map(e => formatEventCard(e, null, true)),
      pagination: buildPagination(total, page, limit),
    })
  }

  const ticketFilter = {
    eventType: 'physical',
    status: { $in: ['published', 'completed'] },
  }
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  if (tab === 'upcoming') ticketFilter.startDate = { $gte: now }
  if (tab === 'complete') ticketFilter.startDate = { $lt: now }

  const [result] = await Registration.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        status: { $ne: 'cancelled' },
        paymentStatus: 'completed',
      },
    },
    {
      $lookup: {
        from: 'events',
        localField: 'eventId',
        foreignField: '_id',
        as: 'event',
      },
    },
    { $unwind: '$event' },
    { $match: Object.fromEntries(Object.entries(ticketFilter).map(([key, value]) => [`event.${key}`, value])) },
    { $sort: tab === 'complete' ? { 'event.startDate': -1 } : { 'event.startDate': 1 } },
    {
      $facet: {
        data: [
          { $skip: skip },
          { $limit: Number(limit) },
          { $set: { eventId: '$event' } },
          { $unset: 'event' },
        ],
        metadata: [{ $count: 'total' }],
      },
    },
  ])
  const registrations = await Event.populate(result?.data || [], [
    { path: 'eventId.organizer', select: 'organizationName organizationLogo' },
    { path: 'eventId.attendees.user', select: 'profileImage' },
  ])
  const total = result?.metadata?.[0]?.total || 0

  return successResponse(res, 200, `Ticket events (${tab}) fetched`, {
    tab,
    events: registrations.map(registration => formatEventCard(
      registration.eventId,
      registration,
      savedIds.some(id => id.toString() === registration.eventId._id.toString())
    )),
    pagination: buildPagination(total, page, limit),
  })
})


export const getTicketDetails = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const { registrationId } = req.params

  const registration = await Registration.findOne({
    _id: registrationId,
    userId,
  })
    .populate({
      path: 'eventId',
      populate: [
        { path: 'organizer', select: 'organizationName organizationLogo' },
        { path: 'attendees.user', select: 'profileImage' },
      ],
    })
    .lean()

  if (!registration || !registration.eventId) {
    return errorResponse(res, 404, 'Ticket not found')
  }

  // ✅ Optional: restrict only paid tickets
  if (registration.paymentStatus !== 'completed') {
    return errorResponse(res, 400, 'Payment not completed')
  }

  const event = registration.eventId

  return successResponse(res, 200, 'Ticket details fetched', {
    ticket: {
      // 🎟 Ticket Info
      ticketId: registration._id,
      ticketCode: registration.ticketCode,
      quantity: registration.quantity || 1,

      // 📅 Event Info
      event: {
        id: event._id,
        title: event.title,
        coverImage: event.coverImage,
        category: event.category,
        eventType: event.eventType,
        startDate: event.startDate,
        startTime: event.startTime,
        venueAddress: event.venueAddress,
        meetingLink: event.meetingLink,
      },

      // 🧑 Organizer
      organizer: event.organizer,

      // 💳 Payment Info
      payment: {
        status: registration.paymentStatus,
        method: registration.paymentMethod,
        amount: registration.amount,
      },

      // 📜 Extra sections (like your UI)
      rules: event.rules || [],
      cancellationPolicy: event.cancellationPolicy || null,
    },
  })
})

// ════════════════════════════════════════════
// 3. TOGGLE SAVE
// ════════════════════════════════════════════
export const toggleSaveEvent = asyncHandler(async (req, res) => {
  const userId = req.user.id
  const eventId = req.params.eventId

  const event = await Event.findOne({
    _id: eventId,
    status: { $in: ['published', 'completed'] },
  })

  if (!event) return errorResponse(res, 404, 'Event not found')

  const user = await User.findById(userId).select('savedEvents')

  const isSaved = user.savedEvents?.some(id => id.toString() === eventId)

  if (isSaved) {
    await User.findByIdAndUpdate(userId, {
      $pull: { savedEvents: eventId },
    })
    return successResponse(res, 200, 'Event removed from saved', {
      isSaved: false,
    })
  } else {
    await User.findByIdAndUpdate(userId, {
      $addToSet: { savedEvents: eventId },
    })
    return successResponse(res, 200, 'Event saved', {
      isSaved: true,
    })
  }
})
