import OrganizerNotification from '../models/Notification.model.js'

// ─────────────────────────────────────────────────────────────
// CORE HELPER — call this anywhere to create a notification
// Non-blocking: errors are caught silently so they never
// break the main API response
// ─────────────────────────────────────────────────────────────
export const createOrgNotif = async ({
  organizerId,
  type,
  title,
  body,
  refId   = null,
  refType = null,
  data    = {},
}) => {
  try {
    await OrganizerNotification.create({
      organizerId,
      type,
      title,
      body,
      refId,
      refType,
      data,
      isRead: false,
    })
  } catch (err) {
    // Never let notification failure crash the main request
    console.error('[OrgNotif] Failed to create:', err.message)
  }
}

// ─────────────────────────────────────────────────────────────
// TEMPLATES
// One function per notification type
// ─────────────────────────────────────────────────────────────

// 1. EVENT REMINDER
//    Triggered: when organizer's event is created/published
//    (replaces cron — fires immediately at publish time)
export const notifyEventReminder = (organizerId, event) =>
  createOrgNotif({
    organizerId,
    type   : 'event_reminder',
    title  : 'Event Reminder',
    body   : `${event.title} is scheduled for ${formatDate(event.startDate)} at ${event.startTime || ''}`.trim(),
    refId  : event._id,
    refType: 'Event',
    data   : { eventId: event._id, eventTitle: event.title },
  })

// 2. PAYMENT RECEIVED
//    Triggered: after Razorpay payment verified successfully
export const notifyPaymentReceived = (organizerId, amount, eventTitle, eventId) =>
  createOrgNotif({
    organizerId,
    type   : 'payment_received',
    title  : 'Payment Received',
    body   : `$${Number(amount).toFixed(2)} payment received for ${eventTitle}`,
    refId  : eventId,
    refType: 'Payment',
    data   : { amount, eventTitle, eventId },
  })

// 3. PAYOUT PROCESSED
//    Triggered: when organizer requests payout (manual)
export const notifyPayoutProcessed = (organizerId, amount) =>
  createOrgNotif({
    organizerId,
    type   : 'payout_processed',
    title  : 'Payout Processed',
    body   : `Your payout of $${Number(amount).toFixed(2)} has been transferred to your account`,
    refType: 'Payment',
    data   : { amount },
  })

// 4. NEW REGISTRATION
//    Triggered: when user registers for organizer's event
export const notifyNewRegistration = (organizerId, userName, eventTitle, eventId, registrationId) =>
  createOrgNotif({
    organizerId,
    type   : 'new_registration',
    title  : 'New Registration',
    body   : `${userName} registered for ${eventTitle}`,
    refId  : eventId,
    refType: 'Registration',
    data   : { userName, eventTitle, eventId, registrationId },
  })

// 5. NEW MESSAGE
//    Triggered: when user sends message to organizer
export const notifyNewMessage = (organizerId, senderName, conversationId) =>
  createOrgNotif({
    organizerId,
    type   : 'new_message',
    title  : 'New Message',
    body   : `${senderName} sent you a message`,
    refId  : conversationId,
    refType: 'Message',
    data   : { senderName, conversationId },
  })

// 6. REFUND REQUESTED
//    Triggered: when user requests refund for organizer's event
export const notifyRefundRequested = (organizerId, userName, eventTitle, eventId) =>
  createOrgNotif({
    organizerId,
    type   : 'refund_requested',
    title  : 'Refund Requested',
    body   : `${userName} requested a refund for ${eventTitle}`,
    refId  : eventId,
    refType: 'Event',
    data   : { userName, eventTitle, eventId },
  })

// ─────────────────────────────────────────────────────────────
// INTERNAL HELPER
// ─────────────────────────────────────────────────────────────
const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  })
}