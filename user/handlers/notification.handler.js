import Notification from '../models/Notification.model.js'

// ─────────────────────────────────────────────────────────────
// createNotification — called from other controllers/handlers
// e.g. after payment, after connection request, after message
// ─────────────────────────────────────────────────────────────
export const createNotification = async ({
  userId,
  type,
  title,
  body,
  refId   = null,
  refType = null,
  data    = null,
}) => {
  try {
    const notification = await Notification.create({
      userId, type, title, body, refId, refType, data,
    })
    return notification
  } catch (error) {
    console.error('[NOTIFICATION] Failed to create:', error.message)
    return null
  }
}

// ─────────────────────────────────────────────────────────────
// Notification templates — keeps messages consistent
// ─────────────────────────────────────────────────────────────
export const NotificationTemplates = {

  eventReminder: (eventTitle, startsAt) => ({
    type : 'event_reminder',
    title: 'Event Reminder',
    body : `${eventTitle} starts ${startsAt}`,
  }),

  newMessage: (senderName) => ({
    type : 'new_message',
    title: 'New Message',
    body : `${senderName} Sent You a message`,
  }),

  connectionRequest: (senderName) => ({
    type : 'connection_request',
    title: 'New Connection Request',
    body : `${senderName} wants to connect with you`,
  }),

  connectionAccepted: (userName) => ({
    type : 'connection_accepted',
    title: 'Connection Accepted',
    body : `${userName} accepted your connection request`,
  }),

  paymentSuccess: (eventTitle, amount) => ({
    type : 'payment_success',
    title: 'Payment Successful',
    body : `Payment of ₹${amount} confirmed for ${eventTitle}`,
  }),

  refundApproved: (eventTitle, amount) => ({
    type : 'refund_update',
    title: 'Refund Approved',
    body : `Your refund of ₹${amount} for ${eventTitle} has been approved`,
  }),

  refundRejected: (eventTitle) => ({
    type : 'refund_update',
    title: 'Refund Rejected',
    body : `Your refund request for ${eventTitle} was rejected`,
  }),

  communityMessage: (communityTitle, senderName) => ({
    type : 'community_message',
    title: 'New Community Message',
    body : `${senderName} sent a message in ${communityTitle}`,
  }),

}