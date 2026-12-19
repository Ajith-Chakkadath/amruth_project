import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// Drives: Notification screen
// Types seen on screen:
//   event_reminder    → "Event Reminder" — Tech Leaders Summit starts tomorrow
//   new_message       → "New Message" — Sarah Chen Sent You a message
//   connection_request → "New Connection Request" — David Park wants to connect
// ─────────────────────────────────────────────────────────────
const notificationSchema = new mongoose.Schema(
  {
    // Recipient
    userId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'User',
      required: true,
      index   : true,
    },

    // Notification type — drives icon + title on screen
    type: {
      type    : String,
      enum    : [
        'event_reminder',       // "Event Reminder" — calendar icon
        'new_message',          // "New Message" — message icon
        'connection_request',   // "New Connection Request" — person icon
        'connection_accepted',  // connection accepted
        'community_message',    // new message in community
        'event_update',         // event details changed
        'refund_update',        // refund approved/rejected
        'payment_success',      // payment confirmed
      ],
      required: true,
      index   : true,
    },

    // Title shown in bold on notification card
    title: { type: String, required: true },

    // Body text shown below title
    body: { type: String, required: true },

    // "New" badge — shown when unread
    isRead: { type: Boolean, default: false, index: true },

    // Reference to related resource (optional)
    // e.g. eventId for event_reminder, senderId for new_message
    refId  : { type: mongoose.Schema.Types.ObjectId, default: null },
    refType: {
      type   : String,
      enum   : ['Event', 'User', 'Connection', 'Message', 'Community', 'Registration'],
      default: null,
    },

    // Deep link data for frontend navigation
    // e.g. { screen: 'EventDetail', params: { eventId: '...' } }
    data: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { timestamps: true }
)

// Fetch all unread for a user fast
notificationSchema.index({ userId: 1, isRead: 1, createdAt: -1 })
notificationSchema.index({ userId: 1, createdAt: -1 })

const Notification = mongoose.model('Notification', notificationSchema)
export default Notification