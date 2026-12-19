import mongoose from 'mongoose'

// ─────────────────────────────────────────────────────────────
// OrganizerNotification Model
// ─────────────────────────────────────────────────────────────
const organizerNotificationSchema = new mongoose.Schema(
  {
    organizerId: {
      type    : mongoose.Schema.Types.ObjectId,
      ref     : 'Organizer',
      required: true,
      index   : true,
    },
    type: {
      type    : String,
      required: true,
      enum    : [
        'event_reminder',
        'payment_received',
        'payout_processed',
        'new_registration',
        'new_message',
        'refund_requested',
        'event_published',
        
      ],
    },
    title    : { type: String, required: true },
    body     : { type: String, required: true },
    isRead   : { type: Boolean, default: false },
    refId    : { type: mongoose.Schema.Types.ObjectId, default: null },
    refType  : { 
      type: String, 
      enum: ['Event','Registration','Payment','Message', null], 
      default: null 
    },
    data     : { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
)

organizerNotificationSchema.index({ organizerId: 1, createdAt: -1 })
organizerNotificationSchema.index({ organizerId: 1, isRead: 1 })

// ✅ FIX
const OrganizerNotification =
  mongoose.models.OrganizerNotification ||
  mongoose.model('OrganizerNotification', organizerNotificationSchema)

export default OrganizerNotification