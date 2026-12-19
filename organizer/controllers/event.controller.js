import Event from '../models/Event.model.js'
import { successResponse, errorResponse } from '../../utils/apiResponse.js'
import asyncHandler from '../../utils/asyncHandler.js'
import { uploadImageToS3 } from '../../config/s3.js'
import Coupon from '../../user/models/Coupon.model.js'
import Notification from '../../user/models/Notification.model.js'
import Registration from '../../user/models/Registration.model.js'
import mongoose from 'mongoose'

// ✅ STEP 1 — Create Event Basic Info (returns event id for next steps)
export const createEventBasicInfo = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const { title, description, category } = req.body

  if (typeof title !== 'string' || !title.trim()) {
    return errorResponse(res, 400, 'Event title is required')
  }

  if (typeof description !== 'string' || !description.trim()) {
    return errorResponse(res, 400, 'Event description is required')
  }

  if (description.length > 3000) {
    return errorResponse(res, 400, 'Description cannot exceed 3000 characters')
  }

  if (category !== undefined && typeof category !== 'string') {
    return errorResponse(res, 400, 'Event category must be a string')
  }

  const eventData = {
    title,
    description,
    category,
    organizer: organizerId,
    status: 'draft',
  }

  if (req.file) {
    const uploaded = await uploadImageToS3(req.file, { folder: 'events' })
    eventData.coverImage = uploaded.url
  }

  const event = await Event.create(eventData)

  return successResponse(res, 201, 'Event draft created', { eventId: event._id, event })
})

// ✅ STEP 2 — Update Date & Location
// export const updateDateLocation = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const eventId = req.params.id
//   const { startDate, endDate, startTime, eventType, venueAddress, meetingLink } = req.body

//   if (!startDate || !eventType) {
//     return errorResponse(res, 400, 'Start date and event type are required')
//   }

//   if (eventType === 'physical' && !venueAddress) {
//     return errorResponse(res, 400, 'Venue address is required for physical events')
//   }

//   if (eventType === 'online' && !meetingLink) {
//     return errorResponse(res, 400, 'Meeting link is required for online events')
//   }

//   const event = await Event.findOne({ _id: eventId, organizer: organizerId })
//   if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

//   const updated = await Event.findByIdAndUpdate(
//     eventId,
//     {
//       $set: {
//         startDate,
//         endDate,
//         startTime,
//         eventType,
//         venueAddress: eventType === 'physical' ? venueAddress : null,
//         meetingLink: eventType === 'online' ? meetingLink : null,
//       },
//     },
//     { new: true }
//   )

//   return successResponse(res, 200, 'Date & location updated', updated)
// })

export const updateDateLocation = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id
  const { startDate, endDate, startTime, eventType, venueAddress } = req.body

  if (!mongoose.isValidObjectId(eventId)) {
    return errorResponse(res, 400, 'Invalid event ID')
  }

  if (typeof startDate !== 'string' || !startDate.trim() || Number.isNaN(Date.parse(startDate))) {
    return errorResponse(res, 400, 'Start date and event type are required')
  }

  if (!['ticket', 'online'].includes(eventType)) {
    return errorResponse(res, 400, 'Event type must be either ticket or online')
  }

  if (endDate !== undefined && (typeof endDate !== 'string' || Number.isNaN(Date.parse(endDate)))) {
    return errorResponse(res, 400, 'End date must be a valid date')
  }

  if (startTime !== undefined && typeof startTime !== 'string') {
    return errorResponse(res, 400, 'Start time must be a string')
  }

  if (eventType === 'ticket' && (typeof venueAddress !== 'string' || !venueAddress.trim())) {
    return errorResponse(res, 400, 'Venue address is required for ticket events')
  }

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  const updated = await Event.findByIdAndUpdate(
    eventId,
    {
      $set: {
        startDate,
        endDate,
        startTime,
        eventType,
        venueAddress: eventType === 'ticket' ? venueAddress : null,
        // meetingLink: eventType === 'online' ? meetingLink : null,
      },
    },
    { returnDocument: "after" }
  )


const registrations = await Registration.find({
  eventId: new mongoose.Types.ObjectId(eventId)
})



  // 🔔 SEND NOTIFICATION
  // const registrations = await Registration.find({ eventId })

  if (registrations.length > 0) {
    await Notification.insertMany(registrations.map((reg) => ({
      userId: reg.userId,
      type: 'event_update',
      title: 'Event Updated',
      body: `Event schedule has been updated`,
      refId: eventId,
      refType: 'Event',
    })))
  }

  return successResponse(res, 200, 'Date & location updated', updated)
})

// ✅ STEP 3 — Update Tickets
export const updateTickets = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id
  const { ticketType, ticketTiers } = req.body

  if (!ticketType) {
    return errorResponse(res, 400, 'Ticket type is required')
  }

  if (ticketType === 'paid' && (!ticketTiers || ticketTiers.length === 0)) {
    return errorResponse(res, 400, 'At least one ticket tier is required for paid events')
  }

  // Validate each tier
  if (ticketTiers && ticketTiers.length > 0) {
    for (const tier of ticketTiers) {
      if (!tier.name || tier.quantity === undefined) {
        return errorResponse(res, 400, 'Each ticket tier must have a name and quantity')
      }
      if (ticketType === 'paid' && (!tier.price || tier.price <= 0)) {
        return errorResponse(res, 400, `Tier "${tier.name}" must have a valid price`)
      }
    }
  }

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  const updated = await Event.findByIdAndUpdate(
    eventId,
    {
      $set: {
        ticketType,
        ticketTiers: ticketType === 'free' ? [] : ticketTiers,
      },
    },
    { returnDocument: "after" }
  )

  return successResponse(res, 200, 'Tickets updated', updated)
})

// ✅ STEP 4 — Update Settings


export const updateSettings = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id

  const { visibility, refundPolicy, coupons } = req.body

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  // ✅ Update event settings
  const updatedEvent = await Event.findByIdAndUpdate(
    eventId,
    {
      $set: {
        visibility: visibility || 'public',
        refundPolicy: refundPolicy || 'no_refund',
      },
    },
    { returnDocument: "after" }
  )

  // ✅ Coupons are OPTIONAL
  if (coupons && Array.isArray(coupons) && coupons.length > 0) {
    const couponDocs = coupons.map(coupon => ({
      ...coupon,
      code: coupon.code.toUpperCase(),
      eventId: eventId,
    }))

    await Coupon.insertMany(couponDocs)
  }

  return successResponse(res, 200, 'Settings updated successfully', updatedEvent)
})

// ✅ STEP 5 — Update Rules & Regulations
export const updateRules = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id
  const { rules } = req.body

  if (!rules || rules.length === 0) {
    return errorResponse(res, 400, 'At least one rule is required')
  }

  for (const rule of rules) {
    if (!rule.title || !rule.content) {
      return errorResponse(res, 400, 'Each rule must have a title and content')
    }
  }

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  const updated = await Event.findByIdAndUpdate(
    eventId,
    { $set: { rules } },
    { returnDocument: "after" }
  )

  return successResponse(res, 200, 'Rules updated', updated)
})

// ✅ STEP 6 — Publish Event (final submit)


export const publishEvent = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  if (!event.startDate || !event.eventType) {
    return errorResponse(res, 400, 'Please complete date & location step first')
  }

  const updated = await Event.findByIdAndUpdate(
    eventId,
    { $set: { status: 'published' } },
    { returnDocument: "after" }
  )

  // 🔔 SEND NOTIFICATION
  const registrations = await Registration.find({ eventId })

  if (registrations.length > 0) {
    await Notification.insertMany(registrations.map((reg) => ({
      userId: reg.userId,
      type: 'event_published',
      title: 'Event is Live',
      body: `${event.title} is now published`,
      refId: eventId,
      refType: 'Event',
    })))
  }

  return successResponse(res, 200, 'Event published successfully', updated)
})

// ✅ Save Draft (can be called anytime)
export const saveDraft = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  const allowedDraftFields = [
    'title', 'description', 'category', 'coverImage', 'startDate', 'endDate',
    'startTime', 'eventType', 'venueAddress', 'meetingLink', 'ticketType',
    'ticketTiers', 'visibility', 'refundPolicy', 'rules', 'tags', 'isFeatured',
  ]
  const draftChanges = Object.fromEntries(
    allowedDraftFields
      .filter((field) => Object.prototype.hasOwnProperty.call(req.body, field))
      .map((field) => [field, req.body[field]])
  )

  const updated = await Event.findOneAndUpdate(
    { _id: eventId, organizer: organizerId },
    { $set: { ...draftChanges, status: 'draft' } },
    { returnDocument: "after" }
  )

  return successResponse(res, 200, 'Draft saved', updated)
})

// ✅ Get Home Screen


export const getHomeScreen = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const now = new Date()

  // 🔥 Upcoming events (only this organizer)
  const upcomingEvents = await Event.find({
    organizer: organizerId,
    status: 'published',
    startDate: { $gte: now },
  })
    .sort({ startDate: 1 })
    .select('title eventType startDate startTime ticketType coverImage attendees organizer')

  // 🔥 Physical / ticket events (only this organizer)
  const eventTickets = await Event.find({
    organizer: organizerId,
    status: 'published',
    eventType: 'physical',
    startDate: { $gte: now },
  })
    .sort({ startDate: 1 })
    .select('title eventType startDate startTime venueAddress coverImage attendees organizer')

  return successResponse(res, 200, 'Home screen fetched', {
    upcomingEvents,
    eventTickets,
  })
})


// ✅ Get Single Event
export const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate('organizer', 'organizationName organizationLogo location')
    .populate('attendees.user', 'name profileImage')

  if (!event) return errorResponse(res, 404, 'Event not found')

  return successResponse(res, 200, 'Event fetched', event)
})



// ✅ Get My Events with tab filtering (Upcoming, Draft, Past, Cancelled)


export const getMyEvents = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id;

  const { tab, search } = req.query;
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1)
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 20, 1), 100)

  const now = new Date();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let filter = {
    organizer: organizerId,
  };

  // ─────────────────────────────
  // TAB FILTERS
  // ─────────────────────────────
  switch (tab) {
    case "upcoming":
      filter.status = "published";
      filter.startDate = { $ne: null, $gte: now };
      break;

    case "past":
      filter.startDate = { $ne: null, $lt: now };
      break;

    case "draft":
      filter.status = "draft";
      break;

    case "cancelled":
      filter.status = "cancelled";
      break;

    default:
      filter.startDate = { $gte: today };
  }

  // ─────────────────────────────
  // SEARCH FILTER
  // ─────────────────────────────
  if (search?.trim()) {
    filter.title = {
      $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      $options: "i",
    };
  }

  // ─────────────────────────────
  // FETCH EVENTS
  // ─────────────────────────────
  const events = await Event.find(filter)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .select('-__v')
    .lean();

  const eventIds = events.map((event) => event._id);

  // ─────────────────────────────
  // FETCH REGISTRATIONS
  // ONLY FOR ORGANIZER EVENTS
  // ─────────────────────────────
  const registrations = await Registration.find({
    eventId: { $in: eventIds },
    paymentStatus: "completed",
  })
    .populate("userId", "name profileImage email")
    .lean();

  // ─────────────────────────────
  // BUILD ATTENDEE MAP
  // ─────────────────────────────
  const attendeeMap = {};

  registrations.forEach((reg) => {
    if (!reg.eventId) return;

    const key = reg.eventId.toString();

    if (!attendeeMap[key]) {
      attendeeMap[key] = [];
    }

    attendeeMap[key].push({
      _id: reg.userId?._id,
      name: reg.userId?.name,
      email: reg.userId?.email,
      profileImage: reg.userId?.profileImage,
      ticketTier: reg.ticketTier,
    });
  });

  // ─────────────────────────────
  // FORMAT EVENTS
  // ─────────────────────────────
  const formattedEvents = events.map((event) => {
    const attendees = attendeeMap[event._id.toString()] || [];

    return {
      ...event,

      attendeeCount: attendees.length,

      attendeeAvatars: attendees.slice(0, 3),

      attendees, // full attendee list
    };
  });

  // ─────────────────────────────
  // RESPONSE
  // ─────────────────────────────
  return successResponse(
    res,
    200,
    "Events fetched successfully",
    formattedEvents
  );
});
// ✅ Cancel Event
// export const cancelEvent = asyncHandler(async (req, res) => {
//   const organizerId = req.organizer.id
//   const eventId = req.params.id

//   const event = await Event.findOne({ _id: eventId, organizer: organizerId })
//   if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

//   if (event.status === 'cancelled') {
//     return errorResponse(res, 400, 'Event is already cancelled')
//   }

//   const updated = await Event.findByIdAndUpdate(
//     eventId,
//     { $set: { status: 'cancelled' } },
//     { new: true }
//   )

//   return successResponse(res, 200, 'Event cancelled', updated)
// })

export const cancelEvent = asyncHandler(async (req, res) => {
  const organizerId = req.organizer.id
  const eventId = req.params.id

  const event = await Event.findOne({ _id: eventId, organizer: organizerId })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  const updated = await Event.findByIdAndUpdate(
    eventId,
    { $set: { status: 'cancelled' } },
    { returnDocument: "after" }
  )

  // 🔔 SEND NOTIFICATION
  // const registrations = await Registration.find({ eventId })

  // for (const reg of registrations) {
  //   await Notification.create({
  //     userId: reg.userId,
  //     type: 'event_cancelled',
  //     title: 'Event Cancelled',
  //     body: `${event.title} has been cancelled`,
  //     refId: eventId,
  //     refType: 'Event',
  //   })
  // }

  return successResponse(res, 200, 'Event cancelled', updated)
})

// ✅ Delete Event
export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findOne({ _id: req.params.id, organizer: req.organizer.id })
  if (!event) return errorResponse(res, 404, 'Event not found or unauthorized')

  await Event.findByIdAndDelete(req.params.id)
  return successResponse(res, 200, 'Event deleted successfully')
})
